from django.core.management.base import BaseCommand
from store.models import Product

class Command(BaseCommand):
    help = 'Seeds the database with initial products'

    def handle(self, *args, **kwargs):
        products = [
            {
                "name": "Nepal National Team Home Kit 2024",
                "category": "Cricket",
                "price": 2500,
                "image": "jersey/nepal national team.png",
                "rating": 4.8,
                "reviews": 120,
                "description": "Official match jersey made with breathable polyester fabric designed for peak performance. Features sweat-wicking technology to keep you dry and comfortable. The iconic red color represents the spirit of the nation."
            },
            {
                "name": "Brazil Home Jersey",
                "category": "Football",
                "price": 2200,
                "image": "jersey/brazil home.png",
                "rating": 4.9,
                "reviews": 95,
                "description": "The iconic yellow and green kit of the Seleção. Feel the samba rhythm."
            },
            {
                "name": "Man United Home Jersey",
                "category": "Football",
                "price": 1650,
                "image": "jersey/manunited home.png",
                "rating": 4.7,
                "reviews": 42,
                "description": "Support the Red Devils with this authentic home jersey. Lightweight and breathable."
            },
            {
                "name": "Lakers Icon Edition",
                "category": "Basketball",
                "price": 2100,
                "image": "jersey/lakers.png",
                "rating": 4.6,
                "reviews": 55,
                "description": "Official Lakers jersey. Show your support for the purple and gold."
            },
            {
                "name": "Man United Away Jersey",
                "category": "Football",
                "price": 1650,
                "image": "jersey/manunited away.png",
                "rating": 4.5,
                "reviews": 30,
                "description": "The stylish away kit for Manchester United."
            },
            {
                "name": "Real Madrid Home",
                "category": "Football",
                "price": 1950,
                "image": "jersey/real madrid home.png",
                "rating": 4.9,
                "reviews": 15,
                "description": "The royal white kit. Elegant design for the kings of Europe."
            },
            {
                "name": "Real Madrid Away",
                "category": "Football",
                "price": 1950,
                "image": "jersey/real madrid away.png",
                "rating": 4.8,
                "reviews": 12,
                "description": "The stunning away kit for Real Madrid."
            },
            {
                "name": "Man Utd 23/24 Jersey",
                "category": "Football",
                "price": 1800,
                "image": "jersey/manunited home.png",
                "rating": 4.5,
                "reviews": 8,
                "description": "The latest kit for the new season."
            }
        ]

        for p_data in products:
            Product.objects.update_or_create(
                name=p_data['name'],
                defaults=p_data
            )
        
        self.stdout.write(self.style.SUCCESS('Successfully seeded products'))
