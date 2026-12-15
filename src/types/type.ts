interface Benefit{
    id: number,
    name: string,
}

interface photo{
    id: number,
    photo: string,
}

interface Testimonial{
    id : number,
    name: string,
    rating: string,
    message: string,
    photo: string,

}

export interface Cosmetic{
    id: number,
    price: number,
    duration: number,
    name: string,
    slug: string,
    is_popular: boolean,
    category:category,
    brand:brand,
    thumbnail: string,
    benefits: Benefit[],
    photos: photo[],
    testimonials: Testimonial[],
    about: string,
}

export interface category{
    id: number,
    name: string,
    slug: string,
    photo: string,
    cosmetics_count: number,
    cosmetics: Cosmetic[],
    popular_cosmetics: Cosmetic[],
}

export interface brand{
    id: number,
    name: string,
    slug: string,
    photo: string,
    cosmetics_count: number,
    cosmetics: Cosmetic[],
    popular_cosmetics: Cosmetic[],
}

export interface bookingdetails{
    id: number,
    name: string,
    phone: string,
    email: string,
    proof: string | null,
    address: string,
    post_code:string,
    city: string,
    booking_trx_id: string,
    quantity: number,
    is_paid: boolean,
    sub_total_amount: number,
    total_tax_amount: number,
    total_amount:number,
    transaction_details: transactiondetails[],
}

interface transactiondetails{
    id: number,
    price: number,
    cosmetic_id: number,
    quantity: number,
    cosmetic: cosmetic,
}

export interface cosmetic{
    cosmetic_id: number,
    slug: string,
    quantity: number,
}

export type BookingFormData ={
    name: string,
    email: string,
    phone: string,
    post_code: string,
    address: string,
    city: string,
};