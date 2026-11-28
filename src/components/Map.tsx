export default function Map() {
  return (
    <section className="h-[500px] w-full relative grayscale hover:grayscale-0 transition-all duration-700">
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3345.543210987654!2d-82.01234567890123!3d33.23456789012345!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88f0a12345678901%3A0x1234567890abcdef!2s2431%20Hoods%20Chapel%20Rd%2C%20Blythe%2C%20GA%2030805!5e0!3m2!1sen!2sus!4v1650000000000!5m2!1sen!2sus"
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen={true}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Johnson Freight Location"
      ></iframe>
      <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_100px_rgba(0,0,0,0.2)]" />
    </section>
  );
}
