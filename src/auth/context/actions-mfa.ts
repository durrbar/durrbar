import axios, { endpoints } from 'src/utils/axios-old';

// MFA LOGIN
export async function loginWithMFA(data: Record<string, any>) {
    // await csrf();
    try {
        const res = await axios.post(endpoints.auth.twoFactorChallenge, data);

        return res.data;
    } catch (error) {
        throw new Error(error.message || error);
    }
}

// MFA ENABLE
export async function enableMFA() {
    try {
        const res = await axios.post(endpoints.user.twoFactorAuthentication);

        return res.data;
    } catch (error) {
        throw new Error(error.message || error);
    }
}

// MFA DISENABLE
export async function disableMFA() {
    try {
        const res = await axios.delete(endpoints.user.twoFactorAuthentication);

        return res.data;
    } catch (error) {
        throw new Error(error.message || error);
    }
}

// MFA CONFIRM
export async function confirmMFA(code: string) {
    // await csrf();
    try {
        const res = await axios.post(endpoints.user.confirmedTwoFactorAuthentication, { code });

        return res.data;
    } catch (error) {
        throw new Error(error.message || error);
    }
}

// MFA QR CODE
export async function mfaQrCode() {
    try {
        const res = await axios.get(endpoints.user.twoFactorQrCode);

        return res.data;
    } catch (error) {
        throw new Error(error.message || error);
    }
}

// MFA Secret Key
export async function mfaSecretKey() {
    try {
        const res = await axios.get(endpoints.user.twoFactorSecretKey);

        return res.data;
    } catch (error) {
        throw new Error(error.message || error);
    }
}

// MFA RECOVERY CODES
export async function mfaRecoveryCodes() {
    try {
        const res = await axios.get(endpoints.user.twoFactorRecoveryCodes);

        return res.data;
    } catch (error) {
        throw new Error(error.message || error);
    }
}

// MFA RECOVERY CODES
export async function regenerateRecoveryCodes() {
    try {
        const res = await axios.post(endpoints.user.twoFactorRecoveryCodes);

        return res.data;
    } catch (error) {
        throw new Error(error.message || error);
    }
}
