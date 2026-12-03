// TODO: set the real business email (and social URLs below) before publishing.
// While CONTACT_EMAIL is empty the email line is hidden.
const CONTACT_EMAIL = "";

const exploreLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const socialLinks = [
  { label: "LinkedIn", href: "#" },
  { label: "X", href: "#" },
  { label: "Instagram", href: "#" },
];

const Footer = () => {
  return (
    <footer id="contact" className="bg-gray-900 text-gray-300 pt-14 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <p className="text-2xl font-bold text-white">Pagestrap</p>
            <p className="mt-2 text-sm font-medium text-blue-300">
              Business growth. Digital solutions. Innovation.
            </p>
            <p className="mt-4 text-sm leading-relaxed">
              We help businesses turn ideas and challenges into practical digital
              solutions.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-3">Explore</h3>
            <ul className="space-y-2 text-sm">
              {exploreLinks.map(({ label, href }) => (
                <li key={label}>
                  <a href={href} className="hover:text-white">{label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-3">Connect</h3>
            <ul className="space-y-2 text-sm">
              {socialLinks.map(({ label, href }) => (
                <li key={label}>
                  <a href={href} className="hover:text-white">{label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-3">Contact</h3>
            <ul className="space-y-2 text-sm">
              {CONTACT_EMAIL && (
                <li>
                  Email:{" "}
                  <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-white">
                    {CONTACT_EMAIL}
                  </a>
                </li>
              )}
              <li>
                Website:{" "}
                <a href="https://pagestrap.com" className="hover:text-white">
                  pagestrap.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
          <p>&copy; {new Date().getFullYear()} Pagestrap. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
