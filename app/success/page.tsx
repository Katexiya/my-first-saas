export default function SuccessPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 text-center">
      <h1 className="text-2xl font-bold">Payment Successful (Test Mode)</h1>
      <p className="mt-2 text-gray-600">
        前端跳转已成功，请前往 Cloudflare Workers Logs 查看 Webhook 回调日志。
      </p>
    </main>
  );
}