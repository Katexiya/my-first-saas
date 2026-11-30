import { CreemCheckout } from "@creem_io/nextjs";

export default function Home() {
  const productId = process.env.CREEM_PRODUCT_ID ?? "";
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 text-center">
      <h1 className="text-3xl font-bold">My First Micro-Tool</h1>
      <p className="mt-3 max-w-md text-gray-600">
        A minimal test landing page to verify custom domain, deployment, and payment callbacks.
      </p>
      <div className="mt-6">
        <CreemCheckout productId={productId}>
          <button className="rounded-lg bg-black px-6 py-3 text-white hover:bg-gray-800 cursor-pointer">
            Unlock Pro ($4.99 Test)
          </button>
        </CreemCheckout>
      </div>
    </main>
  );
}