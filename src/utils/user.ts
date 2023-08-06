import { Auth } from "aws-amplify";

export const getUserDevices = async() => {
    const devices = await Auth.fetchDevices();
    return devices;
}