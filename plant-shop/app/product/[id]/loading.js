// Shown automatically by Next.js while the product page is getting ready.
// It also acts as the "Suspense boundary" Next.js needs because this page
// reads the [id] from the URL, which is only known when someone visits it.
export default function Loading() {
  return (
    <div className="text-center py-5">
      <div className="spinner-border text-success" role="status"></div>
    </div>
  );
}
