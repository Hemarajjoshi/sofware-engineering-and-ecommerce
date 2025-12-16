from django.urls import path
from . import views

urlpatterns = [
    path('products/', views.ProductList.as_view(), name='product-list'),
    path('products/<int:pk>/', views.ProductDetail.as_view(), name='product-detail'),
    path('orders/', views.OrderListCreate.as_view(), name='order-list-create'),
    path('payment/khalti/initiate/', views.KhaltiInitiateView.as_view(), name='khalti-initiate'),
    path('payment/khalti/verify/', views.KhaltiVerifyView.as_view(), name='khalti-verify'),
    path('me/', views.CurrentUserView.as_view(), name='current-user'),
    path('register/', views.RegisterView.as_view(), name='register'),
]
