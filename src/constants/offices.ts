import { _mock } from "src/_mock";

export const _offices = ['Bangladesh'].map((office, index) => ({
    country: office,
    id: _mock.id(index),
    email: 'contact@durrbar.com',
    photoUrl: _mock.image.travel(index + 1),
    address: 'Barguna Sadar, Barguna - 8700, Bangladesh',
    phoneNumber: '+880 17794-96014',
    position: [
        { lat: 22.16040802001953, lng: 90.12010955810547 },
    ][index],
}));