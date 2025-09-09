import jsPDF from 'jspdf';
import 'jspdf-autotable';

export default function exportOfferPDF(offer) {
  const doc = new jsPDF();
  doc.text(`Teklif: ${offer.customer.name}`, 10, 10);

  const body = offer.items.map((item) => [
    item.product.name,
    item.quantity,
    item.price,
    (item.quantity * item.price).toFixed(2)
  ]);

  doc.autoTable({
    head: [['Ürün', 'Adet', 'Birim Fiyat', 'Toplam']],
    body,
    startY: 20
  });

  const finalY = doc.lastAutoTable.finalY || 20;
  doc.text(`KDV: ${offer.taxRate}%`, 10, finalY + 10);
  doc.text(`Toplam: ${offer.total.toFixed(2)}`, 10, finalY + 20);

  doc.save(`teklif-${offer.id}.pdf`);
}
