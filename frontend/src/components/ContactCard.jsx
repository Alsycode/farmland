export default function ContactCard({ property }) {
  const whatsappLink = `https://wa.me/918891581416?text=${encodeURIComponent(
    `Hi, I'm interested in "${property.title}"`
  )}`;

  return (
    <div
      className="
        bg-[#eef2df] rounded-3xl p-5 space-y-5
        shadow-[6px_6px_14px_rgba(163,175,147,0.6)]
      "
    >
      {/* VISIT FORM */}
      <VisitForm propertyId={property._id} />

      {/* ACTION BAR */}
      <div className="grid grid-cols-2 gap-3 pt-3">
        <a
          href="tel:+918891581416"
          className="
            text-center py-3 rounded-xl
            border border-[#5a6f4d] text-[#2f3a2f] font-medium
            hover:bg-[#5a6f4d] hover:text-white transition-colors
          "
        >
          Call
        </a>

        <a
          href={whatsappLink}
          target="_blank"
          rel="noreferrer"
          className="
            text-center py-3 rounded-xl
            bg-[#5a6f4d] text-white font-semibold
            hover:opacity-90 transition-opacity
          "
        >
          WhatsApp
        </a>
      </div>
    </div>
  );
}