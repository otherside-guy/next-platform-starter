import Image from 'next/image';

export default function Page() {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen px-6 text-center">
            <Image
                src="/images/otherside-logo.png"
                alt="Otherside Logo"
                width={400}
                height={100}
                className="mb-12 max-w-full h-auto"
                priority
            />
            <p className="max-w-xl leading-relaxed text-neutral-700">
                We&apos;re so busy building our customers experiences we forgot to build our own!
            </p>
            <p className="mt-8 text-neutral-700">
                In the mean-time, please contact{' '}
                <a href="mailto:guy@otherside.co.nz" className="text-neutral-700 hover:text-neutral-900 underline">
                    guy@otherside.co.nz
                </a>
                . 🍺
            </p>
            <p className="mt-8 text-neutral-700">
                See you soon x
            </p>
        </div>
    );
}
