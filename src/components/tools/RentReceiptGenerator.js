'use client';
import { useState } from 'react';
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';
import { download } from './ui';

export default function RentReceiptGenerator() {
  const [tenant, setTenant] = useState('Rahul Sharma');
  const [landlord, setLandlord] = useState('Suresh Verma');
  const [pan, setPan] = useState('ABCDE1234F');
  const [rent, setRent] = useState(18000);
  const [month, setMonth] = useState('December 2026');
  const [address, setAddress] = useState('12 MG Road, New Delhi');

  async function generatePdf() {
    const doc = await PDFDocument.create();
    const page = doc.addPage([595, 420]);
    const font = await doc.embedFont(StandardFonts.Helvetica);
    const bold = await doc.embedFont(StandardFonts.HelveticaBold);

    page.drawRectangle({ x: 30, y: 30, width: 535, height: 360, borderColor: rgb(0.2, 0.2, 0.2), borderWidth: 1 });
    page.drawText('RENT RECEIPT (HRA)', { x: 50, y: 355, size: 18, font: bold });
    page.drawText(`Month: ${month}`, { x: 400, y: 355, size: 12, font });
    page.drawText(`Received a sum of Rs. ${rent}/- from ${tenant}`, { x: 50, y: 300, size: 12, font });
    page.drawText(`towards monthly rent of property located at:`, { x: 50, y: 280, size: 12, font });
    page.drawText(address, { x: 50, y: 258, size: 12, font: bold });
    page.drawText(`Landlord Name: ${landlord}`, { x: 50, y: 200, size: 12, font });
    page.drawText(`Landlord PAN: ${pan}`, { x: 50, y: 180, size: 12, font });
    page.drawText('Revenue Stamp / Signature', { x: 390, y: 80, size: 11, font });

    download(new Blob([await doc.save()], { type: 'application/pdf' }), `rent-receipt-${month.replace(/\s+/g, '-')}.pdf`);
  }

  return (
    <div className="tool">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
        <label className="field"><span>Tenant Name</span><input type="text" value={tenant} onChange={(e) => setTenant(e.target.value)} /></label>
        <label className="field"><span>Landlord Name</span><input type="text" value={landlord} onChange={(e) => setLandlord(e.target.value)} /></label>
        <label className="field"><span>Landlord PAN</span><input type="text" value={pan} onChange={(e) => setPan(e.target.value)} /></label>
        <label className="field"><span>Monthly Rent (₹)</span><input type="number" value={rent} onChange={(e) => setRent(Number(e.target.value))} /></label>
      </div>
      <label className="field"><span>Month / Period</span><input type="text" value={month} onChange={(e) => setMonth(e.target.value)} /></label>
      <label className="field"><span>Property Address</span><input type="text" value={address} onChange={(e) => setAddress(e.target.value)} /></label>
      <button type="button" className="btn" onClick={generatePdf}>Download Rent Receipt PDF</button>
    </div>
  );
}
