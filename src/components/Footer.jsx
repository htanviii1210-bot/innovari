function Footer() {
  return (
    <footer className="bg-black text-white py-10 px-6">
      <div className="max-w-6xl mx-auto flex flex-col items-center text-center space-y-4">
        
        {/* Logo / Name */}
        <h2 className="text-3xl font-bold tracking-wide">
          INNOVARI
        </h2>

        {/* Tagline */}
        <p className="text-gray-300 text-lg">
          Empowering Women Entrepreneurs Through Innovation
        </p>

        {/* Social Links */}
        <div className="flex gap-6 mt-4">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-pink-400 transition"
          >
            Instagram
          </a>

          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-400 transition"
          >
            LinkedIn
          </a>

          <a
            href="mailto:yourmail@example.com"
            className="hover:text-yellow-400 transition"
          >
            Email
          </a>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-700 w-full pt-6 mt-6">
          <p className="text-sm text-gray-400">
            © 2026 Innovari. All Rights Reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;