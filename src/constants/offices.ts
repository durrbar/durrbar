import { _mock } from "src/_mock/zone";

const LAT_LONG = [
    [22.16040802001953, 90.12010955810547],
];

export const _offices = ['Bangladesh'].map((office, index) => ({
    country: office,
    address: _mock.fullAddress(index),
    phoneNumber: _mock.phoneNumber(index),
    email: _mock.email(index),
    photo: _mock.image.travel(index + 4),
    latlng: LAT_LONG[index],
}));