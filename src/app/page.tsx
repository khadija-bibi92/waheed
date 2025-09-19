const HomePage = () => {
  return (
    <div className="text-center">
      <img
        src="/hadi.jpg"
        alt="Home"
        className="mx-auto rounded-2xl shadow-lg mb-6 w-full max-w-2xl"
      />
      <h2 className="text-3xl font-bold">Welcome to My Website</h2>
      <p className="text-blue-100 mt-2">
        This is the Home page built with Next.js 15 and TailwindCSS.
      </p>
    </div>
  );
};

export default HomePage;