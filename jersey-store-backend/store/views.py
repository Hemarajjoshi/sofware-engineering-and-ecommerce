from rest_framework import generics, permissions
from .models import Product, Order
from django.contrib.auth.models import User
from .serializers import ProductSerializer, OrderSerializer, UserSerializer

class ProductList(generics.ListAPIView):
    queryset = Product.objects.all()
    serializer_class = ProductSerializer
    permission_classes = [permissions.AllowAny]

class ProductDetail(generics.RetrieveAPIView):
    queryset = Product.objects.all()
    serializer_class = ProductSerializer
    permission_classes = [permissions.AllowAny]

class OrderListCreate(generics.ListCreateAPIView):
    serializer_class = OrderSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Order.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

import requests
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from django.conf import settings

class KhaltiInitiateView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        order_id = request.data.get('order_id')
        try:
            order = Order.objects.get(id=order_id, user=request.user)
        except Order.DoesNotExist:
            return Response({'error': 'Order not found'}, status=status.HTTP_404_NOT_FOUND)

        url = "https://a.khalti.com/api/v2/epayment/initiate/"
        payload = {
            "return_url": "http://localhost:5173/payment/khalti", # Frontend URL
            "website_url": "http://localhost:5173/",
            "amount": int(order.total_amount * 100), # Amount in paisa
            "purchase_order_id": str(order.id),
            "purchase_order_name": f"Order #{order.id}",
            "customer_info": {
                "name": request.user.username,
                "email": request.user.email or "test@example.com",
                "phone": "9800000000" # Placeholder
            }
        }
        
        # TODO: Replace with actual Secret Key from env or settings
        # Use 'test_secret_key_...' for Sandbox (a.khalti.com)
        # Use 'live_secret_key_...' for Production (khalti.com)
        KHALTI_SECRET_KEY = 'test_secret_key_INSERT_YOUR_KEY_HERE'
        
        # MOCK MODE: If key is not set, simulate success
        if 'INSERT_YOUR_KEY_HERE' in KHALTI_SECRET_KEY:
             mock_pidx = f"mock_pidx_{order.id}_{request.user.id}"
             order.pidx = mock_pidx
             order.save()
             return Response({
                 "pidx": mock_pidx,
                 "payment_url": f"http://localhost:5173/payment/khalti?pidx={mock_pidx}",
                 "expires_at": "2099-12-31T23:59:59.999999+05:45",
                 "expires_in": 1800
             })

        headers = {
            'Authorization': f'Key {KHALTI_SECRET_KEY}', 
            'Content-Type': 'application/json',
        }

        response = requests.post(url, headers=headers, json=payload)
        data = response.json()
        
        print("Khalti Response:", data) # Debugging

        if response.status_code == 200:
            order.pidx = data.get('pidx')
            order.save()
            return Response(data)
        else:
            return Response(data, status=response.status_code)

class KhaltiVerifyView(APIView):
    permission_classes = [permissions.AllowAny] # Callback might come from Khalti

    def post(self, request):
        pidx = request.data.get('pidx')
        if not pidx:
            return Response({'error': 'pidx is required'}, status=status.HTTP_400_BAD_REQUEST)

        url = "https://a.khalti.com/api/v2/epayment/lookup/"
        payload = {'pidx': pidx}
        # TODO: Replace with actual Secret Key from env or settings
        KHALTI_SECRET_KEY = 'test_secret_key_INSERT_YOUR_KEY_HERE'
        
        # MOCK MODE: If pidx is mock, simulate success
        if pidx.startswith('mock_pidx_'):
            try:
                order = Order.objects.get(pidx=pidx)
                order.status = 'Processing'
                order.transaction_id = f"mock_txn_{pidx}"
                order.save()
                return Response({
                    "pidx": pidx,
                    "total_amount": int(order.total_amount * 100),
                    "status": "Completed",
                    "transaction_id": order.transaction_id,
                    "fee": 0,
                    "refunded": False
                })
            except Order.DoesNotExist:
                return Response({'error': 'Order not found'}, status=status.HTTP_404_NOT_FOUND)

        headers = {
            'Authorization': f'Key {KHALTI_SECRET_KEY}',
            'Content-Type': 'application/json',
        }

        response = requests.post(url, headers=headers, json=payload)
        data = response.json()

        if response.status_code == 200:
            status_val = data.get('status')
            if status_val == 'Completed':
                # Update order status
                try:
                    order = Order.objects.get(pidx=pidx)
                    order.status = 'Processing' # Or 'Paid'
                    order.transaction_id = data.get('transaction_id')
                    order.save()
                except Order.DoesNotExist:
                    pass # Log error
            return Response(data)
        else:
            return Response(data, status=response.status_code)
class CurrentUserView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        serializer = UserSerializer(request.user)
        return Response(serializer.data)
class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    permission_classes = [permissions.AllowAny]
    serializer_class = UserSerializer

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = User.objects.create_user(
            username=serializer.validated_data['username'],
            email=serializer.validated_data['email'],
            password=request.data['password']
        )
        return Response({
            "user": UserSerializer(user, context=self.get_serializer_context()).data,
            "message": "User created successfully. Now perform Login to get your token",
        })
