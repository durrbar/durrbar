'use server';

import { cookies } from 'next/headers';

import axios from 'src/utils/axios-new';
import { endpoints } from 'src/utils/axios-old';

import { CONFIG } from 'src/config-global';

// ----------------------------------------------------------------------

export type SignInParams = {
    email: string;
    password: string;
};

export type SignUpParams = {
    email: string;
    password: string;
    password_confirmation: string;
    name: string;
    first_name: string;
    last_name: string;
};

const authToken = CONFIG.auth.token;

export async function csrf() {
    await axios.get('/sanctum/csrf-cookie');
}

export async function checkAuth() {
    const res = await axios.get(endpoints.user.me);

    return JSON.stringify(res.data);
}

export async function setSessionCookie() {
    const plusSevenDays = 7 * 24 * 60 * 60 * 1000;

    cookies().set('durrbar_session', '54|EWTWz8OloAvZKLnzhVDnCn3qTEp47ACHIdoq1pzp1c480482', {
        httpOnly: true,
        sameSite: 'lax',
        // secure: true,
        expires: Date.now() + plusSevenDays,
    });
}

export async function credentialLogin({ email, password }: SignInParams) {
    try {
        const params = { email, password };

        const res = await axios.post(endpoints.auth.login, params);

        const { access_token } = res.data;

        if (!access_token) {
            throw new Error('Access token not found in response');
        }

        const plusSevenDays = 7 * 24 * 60 * 60 * 1000;

        cookies().set(authToken, access_token, {
            httpOnly: true,
            sameSite: 'lax',
            secure: true,
            expires: Date.now() + plusSevenDays,
        });
    } catch (error) {
        console.error('Error during sign in:', error);
        throw new Error(error.message || error);
    }
}

export async function loginWithFacebook() {
    try {
        return (`http://localhost:8000${endpoints.auth.loginProvider('facebook')}`)
    } catch (error) {
        throw new Error(error.message || error);
    }
}

export async function loginWithGoogle() {
    try {
        return (`http://localhost:8000${endpoints.auth.loginProvider('google')}`)
    } catch (error) {
        throw new Error(error.message || error);
    }
}

export async function registerUser({
    email,
    password,
    password_confirmation,
    name,
    first_name,
    last_name,
}: SignUpParams) {
    const params = {
        name,
        email,
        password,
        last_name,
        first_name,
        password_confirmation,
    };

    try {
        const res = await axios.post(endpoints.auth.register, params);

        const { access_token } = res.data;

        if (!access_token) {
            throw new Error('Access token not found in response');
        }

        const plusSevenDays = 7 * 24 * 60 * 60 * 1000;

        cookies().set(authToken, access_token, {
            httpOnly: true,
            sameSite: 'lax',
            secure: true,
            expires: Date.now() + plusSevenDays,
        });
    } catch (error) {
        console.error('Error during sign up:', error);
        throw new Error(error.message || error);
    }
}

export async function logoutUser() {
    try {
        await axios.post(endpoints.auth.logout);

        cookies().delete(authToken);
    } catch (error) {
        console.error('Error during sign out:', error);
        throw new Error(error.message || error);
    }
}

// CHANGE PASSWORD
export async function changePassword(
    oldPassword: string,
    newPassword: string,
    password_confirmation: string
) {
    const data = {
        oldPassword,
        newPassword,
        password_confirmation,
    };

    // await csrf();
    try {
        const res = await axios.post(endpoints.user.changePassword, data);

        return res.data;
    } catch (error) {
        throw new Error(error.message || error);
    }
}

// NEW PASSWORD
export async function updatePassword(
    email: string,
    token: string,
    password: string,
    password_confirmation: string
) {
    const data = {
        email,
        token,
        password,
        password_confirmation,
    };

    // await csrf();
    try {
        const res = await axios.post(endpoints.auth.newPassword, data);

        return res.data;
    } catch (error) {
        throw new Error(error.message || error);
    }
}

// FORGOT PASSWORD
export async function forgotPassword(email: string) {
    const data = {
        email,
    };

    // await csrf();
    try {
        const res = await axios.post(endpoints.auth.forgotPassword, data);

        return res.data;
    } catch (error) {
        throw new Error(error.message || error);
    }
}

// CONFIRM PASSWORD
export async function confirmPassword(password: string) {
    const data = {
        password,
    };

    try {
        const res = await axios.post(endpoints.user.confirmPassword, data);

        return res.data;
    } catch (error) {
        throw new Error(error.message || error);
    }
}

export async function resendCodeRegister() {
    // await csrf();
    try {
        const res = await axios.post(endpoints.auth.resendCodeEmailVerification);

        return res.data;
    } catch (error) {
        throw new Error(error.message || error);
    }
}

export async function confirmRegister(email: string, code: string) {
    //
}

//
export async function updateProfileInfo(data: Record<string, any>) {
    // await csrf();
    try {
        const res = await axios.put(endpoints.user.updateProfileInfo, data);

        return res.data;
    } catch (error) {
        throw new Error(error.message || error);
    }
}

// MFA LOGIN
export async function loginWithMFA(code: string) {
    const data = {
        code,
    };
    // await csrf();
    try {
        const res = await axios.post(endpoints.auth.login, data);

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
        const res = await axios.post(endpoints.user.confirmedTwoFactorAuthentication, code);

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

// MFA RECOVERY CODES
export async function mfaRecoveryCodes() {
    try {
        const res = await axios.get(endpoints.user.twoFactorQrCode);

        return res.data;
    } catch (error) {
        throw new Error(error.message || error);
    }
}
