import { signIn } from '@/helpers/sign-in';

export async function POST(req: Request) {
    return signIn('/auth/login', await req.json());
}
