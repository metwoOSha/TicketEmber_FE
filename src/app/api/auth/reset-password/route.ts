import { signIn } from '@/helpers/sign-in';

export async function POST(req: Request) {
    return signIn('/auth/reset-password', await req.json());
}
