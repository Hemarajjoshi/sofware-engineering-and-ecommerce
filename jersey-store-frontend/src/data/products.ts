export interface Product {
    id: string;
    name: string;
    category: string;
    price: number;
    originalPrice?: number;
    image: string;
    rating: number;
    reviews: number;
    isNew?: boolean;
    isHot?: boolean;
    isSale?: boolean;
    description: string;
}

export const products: Product[] = [
    {
        id: '1',
        name: 'Nepal National Team Home Kit 2024',
        category: 'Cricket',
        price: 2500,
        originalPrice: 3000,
        image: '/jersey/nepal national team.png',
        rating: 4.8,
        reviews: 120,
        isNew: true,
        description: 'Official match jersey made with breathable polyester fabric designed for peak performance. Features sweat-wicking technology to keep you dry and comfortable. The iconic red color represents the spirit of the nation.'
    },
    {
        id: '2',
        name: 'Argentina Home Kit',
        category: 'Football',
        price: 1800,
        image: 'https://images.unsplash.com/photo-1511746315314-99154be9839b?auto=format&fit=crop&q=80&w=800', // Keep placeholder as no image found
        rating: 4.9,
        reviews: 85,
        isHot: true,
        description: 'Classic blue and white stripes. Made for comfort and style on and off the pitch.'
    },
    {
        id: '3',
        name: 'Man United Home Jersey',
        category: 'Football',
        price: 1650,
        image: '/jersey/manunited home.png',
        rating: 4.7,
        reviews: 42,
        description: 'Support the Red Devils with this authentic home jersey. Lightweight and breathable.'
    },
    {
        id: '4',
        name: 'Lakers Icon Edition',
        category: 'Basketball',
        price: 2100,
        image: '/jersey/lakers.png',
        rating: 4.6,
        reviews: 55,
        description: 'Official Lakers jersey. Show your support for the purple and gold.'
    },
    {
        id: '5',
        name: 'Man United Away Jersey',
        category: 'Football',
        price: 1650,
        image: '/jersey/manunited away.png',
        rating: 4.5,
        reviews: 30,
        description: 'The stylish away kit for Manchester United.'
    },
    {
        id: '6',
        name: 'Real Madrid Home',
        category: 'Football',
        price: 1950,
        image: '/jersey/real madrid home.png',
        rating: 4.9,
        reviews: 15,
        description: 'The royal white kit. Elegant design for the kings of Europe.'
    },
    {
        id: '7',
        name: 'Real Madrid Away',
        category: 'Football',
        price: 1950,
        image: '/jersey/real madrid away.png',
        rating: 4.8,
        reviews: 12,
        description: 'The stunning away kit for Real Madrid.'
    },
    {
        id: '8',
        name: 'Man Utd 23/24 Jersey',
        category: 'Football',
        price: 1800,
        image: '/jersey/manunited home.png', // Reusing home image as placeholder
        rating: 4.5,
        reviews: 8,
        description: 'The latest kit for the new season.'
    }
];
