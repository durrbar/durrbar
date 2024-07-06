'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

import { paths } from 'src/routes/paths-old';

import axios from 'src/utils/axios-new';
import { endpoints } from 'src/utils/axios-old';

import { CONFIG } from 'src/config-global';

// ----------------------------------------------------------------------

const passwordConfirm = paths.auth.confirmPassword;

const passwordConfirmAPI = endpoints.user.confirmPassword;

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

export async function checkAuth() {
    const res = await axios.get(endpoints.user.me);

    return JSON.stringify(res.data);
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

        return JSON.stringify(res.data);
    } catch (error) {
        console.error('Error during sign in:', error);
        throw error;
    }
}

export async function loginWithFacebook() {
    //
}

export async function loginWithGoogle() {
    //
}

export async function registerUser({
    email,
    password,
    password_confirmation,
    name,
    first_name,
    last_name
}: SignUpParams) {
    const params = {
        name,
        email,
        password,
        last_name,
        first_name,
        password_confirmation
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

        return JSON.stringify(res.data);
    } catch (error) {
        console.error('Error during sign up:', error);
        throw error;
    }
}

export async function logoutUser() {
    try {
        await axios.post(endpoints.auth.logout);

        cookies().delete(authToken);
    } catch (error) {
        console.error('Error during sign out:', error);
        throw error;
    }
}

// CHANGE PASSWORD
export async function changePassword(oldPassword: string, newPassword: string, password_confirmation: string) {
    const data = {
        oldPassword,
        newPassword,
        password_confirmation
    };

    // await csrf();
    await axios
        .post(endpoints.user.changePassword, data)
        .then((res) => res.data)
        .catch((error) => {
            if (error.response.status !== 409) throw error;

            redirect('/auth/verify-email');
        });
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
    await axios
        .post(endpoints.auth.newPassword, data)
        .then((res) => res.data)
        .catch((error) => {
            if (error.response.status !== 409) throw error;

            redirect('/auth/verify-email');
        });
}

// FORGOT PASSWORD
export async function forgotPassword(email: string) {
    const data = {
        email,
    };

    // await csrf();
    await axios
        .post(endpoints.auth.forgotPassword, data)
        .then((res) => res.data)
        .catch((error) => {
            if (error.response.status !== 409) throw error;

            redirect('/auth/verify-email');
        });
}

// CONFIRM PASSWORD
export async function confirmPassword(password: string) {
    const data = {
        password,
    };

    // await csrf();
    axios
        .post(endpoints.user.confirmPassword, data)
        .then((res) => res.data)
        .catch((error) => {
            if (error.response.status !== 409) throw error;
        });
}

export async function resendCodeRegister() {
    // await csrf();
    const res = await axios.post(endpoints.auth.resendCodeEmailVerification);

    console.log('resendCodeRegister', res);
}

export async function confirmRegister(email: string, code: string) {
    //
}

//
export async function updateProfileInfo(data: Record<string, any>) {
    // await csrf();
    const res = await axios.put(endpoints.user.updateProfileInfo, data);

    console.log('updateProfileInfo', res);
}

// MFA LOGIN
export async function loginWithMFA(code: string) {
    const data = {
        code,
    };
    // await csrf();
    const res = await axios
        .post(endpoints.auth.login, data)
        .then((response) => response.data)
        .catch((error) => {
            console.log(error);
        });

    // const { user } = res.data;
    console.log('res', res);
}

// MFA ENABLE
export async function enableMFA(returnTo?: string) {
    // await csrf();
    axios
        .post(endpoints.user.twoFactorAuthentication)
        .then((res) => res.data)
        .catch((error) => {
            console.error(error);
            if (error?.message === 'Password confirmation required.') {
                if (returnTo) {
                    const href = `${passwordConfirm}?${returnTo}`;
                    redirect(href);
                }
            }
        });
}

// MFA DISENABLE
export async function disableMFA(returnTo?: string) {
    // await csrf();
    const res = await axios
        .delete(endpoints.user.twoFactorAuthentication)
        .then((response) => response.data)
        .catch((error) => {
            console.error(error);
            if (error?.message === 'Password confirmation required.') {
                if (returnTo) {
                    const href = `${passwordConfirm}?${returnTo}`;
                    redirect(href);
                }
            }
        });

    console.log('res', res);
    return res;
}

// MFA CONFIRM
export async function confirmMFA(code: string, returnTo?: string) {
    // await csrf();
    const res = await axios
        .post(endpoints.user.confirmedTwoFactorAuthentication, code)
        .then((response) => response.data)
        .catch((error) => {
            console.error(error);
            if (error?.message === 'Password confirmation required.') {
                if (returnTo) {
                    const href = `${passwordConfirm}?${returnTo}`;
                    redirect(href);
                }
            }
        });

    console.log('res', res);
}

// MFA QR CODE
export async function mfaQrCode(returnTo?: string) {
    const res = await axios
        .get(endpoints.user.twoFactorQrCode)
        .then((response) => response.data)
        .catch((error) => {
            console.error(error);
            if (error?.message === 'Password confirmation required.') {
                if (returnTo) {
                    const href = `${passwordConfirmAPI}?${returnTo}`;
                    redirect(href);
                }
            }
        });
    console.log('res', res);
}

// MFA RECOVERY CODES
export async function mfaRecoveryCodes(returnTo?: string) {
    const res = await axios
        .get(endpoints.user.twoFactorQrCode)
        .then((response) => response.data)
        .catch((error) => {
            console.error(error);
            if (error?.message === 'Password confirmation required.') {
                if (returnTo) {
                    const href = `${passwordConfirmAPI}?${returnTo}`;
                    redirect(href);
                }
            }
        });
    console.log('res', res);
}
