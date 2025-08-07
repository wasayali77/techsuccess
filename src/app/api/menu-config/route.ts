export async function GET() {
  return Response.json([
    { label: 'Dashboard', path: '/tech/dashboard' },
    { label: 'Tools', path: '/tech/tools' },
  ]);
}