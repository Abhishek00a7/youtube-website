const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white text-center py-6">
      <p className="mb-2">
        © {new Date().getFullYear()} Video School by Anjali
      </p>
      <a
        href="https://www.youtube.com/@videoschoolbyanjali"
        target="_blank"
        rel="noreferrer"
        className="text-red-500 font-semibold"
      >
        YouTube
      </a>
    </footer>
  );
};

export default Footer;
