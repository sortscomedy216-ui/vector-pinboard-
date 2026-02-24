'use client';
import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function DataSafetyPage() {
  const [lang, setLang] = useState<'en' | 'hi'>('en');

  return (
    <div className="bg-background text-foreground py-8">
      <div className="container mx-auto p-4 md:p-8 max-w-4xl">
        <div className="flex justify-between items-center mb-6">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-md border border-input bg-transparent px-4 py-2 text-sm font-medium shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </Link>
          <button
            onClick={() => setLang(lang === 'en' ? 'hi' : 'en')}
            className="px-4 py-2 border rounded-md text-sm hover:bg-accent hover:text-accent-foreground"
          >
            {lang === 'en' ? 'हिंदी में देखें' : 'View in English'}
          </button>
        </div>

        {lang === 'en' ? (
          <>
            <h1 className="text-3xl font-bold mb-4 text-primary">Data Safety Declaration</h1>
            <h2 className="text-2xl font-semibold mt-6">
              Harivant Home Services
            </h2>
            <p className="mt-2 text-muted-foreground">
              Effective Date: 01 January 2026
            </p>

            <h3 className="text-xl font-semibold mt-8 border-b pb-2">
              1. Data Collection
            </h3>
            <p className="mt-4 text-muted-foreground">
              Harivant Home Services collects the following limited information:
            </p>
            <ul className="list-disc list-inside mt-3 space-y-1 text-muted-foreground">
              <li>Service provider's name</li>
              <li>Mobile number</li>
              <li>Service category</li>
              <li>Area / Location</li>
              <li>Optional details</li>
            </ul>
            <p className="mt-4 text-muted-foreground">
              Mandatory registration is not required for customers.
            </p>

            <h3 className="text-xl font-semibold mt-8 border-b pb-2">
              2. Purpose of Data Use
            </h3>
            <p className="mt-4 text-muted-foreground">
              The collected information is used only for the following
              purposes:
            </p>
            <ul className="list-disc list-inside mt-3 space-y-1 text-muted-foreground">
              <li>Connecting customers and service providers</li>
              <li>Profile verification</li>
              <li>Administrative review</li>
              <li>Displaying a list based on service category and area</li>
            </ul>
            <p className="mt-4 text-muted-foreground">
              Data is not used for advertising, social tracking, or third-party
              marketing.
            </p>

            <h3 className="text-xl font-semibold mt-8 border-b pb-2">
              3. Data Sharing
            </h3>
            <p className="mt-4 text-muted-foreground">
              Harivant does not sell or rent any user's personal data to any
              third party.
            </p>
            <p className="mt-4 text-muted-foreground">
              Information may be provided to the relevant government authority
              if required by law.
            </p>

            <h3 className="text-xl font-semibold mt-8 border-b pb-2">
              4. Data Security Measures
            </h3>
            <ul className="list-disc list-inside mt-4 space-y-2 text-muted-foreground">
              <li>Server-side authentication is implemented.</li>
              <li>Admin login is secured.</li>
              <li>
                Every profile is verified before being made public.
              </li>
              <li>
                Technical security measures are adopted to prevent unauthorized
                access.
              </li>
            </ul>

            <h3 className="text-xl font-semibold mt-8 border-b pb-2">
              5. User Rights
            </h3>
            <ul className="list-disc list-inside mt-4 space-y-2 text-muted-foreground">
              <li>
                Service providers can request to delete or modify their
                profiles.
              </li>
              <li>Profiles can be deleted after approval.</li>
            </ul>

            <h3 className="text-xl font-semibold mt-8 border-b pb-2">
              6. Policy Amendments
            </h3>
            <p className="mt-4 text-muted-foreground">
              Harivant may amend this Data Safety Declaration from time to time.
              The revised policy will become effective as soon as it is
              published on the app or website.
            </p>

            <h3 className="text-xl font-semibold mt-8 border-b pb-2">
              Important Declaration
            </h3>
            <p className="mt-4 font-semibold text-muted-foreground">
              By using this app, the user agrees to these policies.
            </p>
          </>
        ) : (
          <>
            <h1 className="text-3xl font-bold mb-4 text-primary">
              डेटा सुरक्षा घोषणा (Data Safety Declaration)
            </h1>
            <h2 className="text-2xl font-semibold mt-6">
              Harivant Home Services
            </h2>
            <p className="mt-2 text-muted-foreground">
              प्रभावी तिथि: 01 जनवरी 2026
            </p>

            <h3 className="text-xl font-semibold mt-8 border-b pb-2">
              1. डेटा संग्रह
            </h3>
            <p className="mt-4 text-muted-foreground">
              Harivant Home Services निम्न सीमित जानकारी एकत्र करता है:
            </p>
            <ul className="list-disc list-inside mt-3 space-y-1 text-muted-foreground">
              <li>सेवा प्रदाता का नाम</li>
              <li>मोबाइल नंबर</li>
              <li>सेवा श्रेणी</li>
              <li>क्षेत्र / स्थान</li>
              <li>वैकल्पिक विवरण</li>
            </ul>
            <p className="mt-4 text-muted-foreground">
              ग्राहकों से अनिवार्य पंजीकरण नहीं लिया जाता।
            </p>

            <h3 className="text-xl font-semibold mt-8 border-b pb-2">
              2. डेटा उपयोग का उद्देश्य
            </h3>
            <p className="mt-4 text-muted-foreground">
              संग्रहित जानकारी का उपयोग केवल निम्न उद्देश्यों के लिए किया जाता है:
            </p>
            <ul className="list-disc list-inside mt-3 space-y-1 text-muted-foreground">
              <li>ग्राहकों और सेवा प्रदाताओं को जोड़ना</li>
              <li>प्रोफ़ाइल सत्यापन</li>
              <li>प्रशासनिक समीक्षा</li>
              <li>सेवा श्रेणी और क्षेत्र के आधार पर सूची प्रदर्शित करना</li>
            </ul>
            <p className="mt-4 text-muted-foreground">
              डेटा का उपयोग विज्ञापन, सोशल ट्रैकिंग या थर्ड-पार्टी मार्केटिंग के
              लिए नहीं किया जाता।
            </p>

            <h3 className="text-xl font-semibold mt-8 border-b pb-2">
              3. डेटा साझा करना
            </h3>
            <p className="mt-4 text-muted-foreground">
              Harivant किसी भी उपयोगकर्ता का व्यक्तिगत डेटा किसी तृतीय पक्ष को
              बेचता या किराए पर नहीं देता।
            </p>
            <p className="mt-4 text-muted-foreground">
              कानूनी आवश्यकता होने पर संबंधित सरकारी प्राधिकरण को जानकारी प्रदान
              की जा सकती है।
            </p>

            <h3 className="text-xl font-semibold mt-8 border-b pb-2">
              4. डेटा सुरक्षा उपाय
            </h3>
            <ul className="list-disc list-inside mt-4 space-y-2 text-muted-foreground">
              <li>सर्वर-साइड प्रमाणीकरण लागू है।</li>
              <li>एडमिन लॉगिन सुरक्षित है।</li>
              <li>
                कोई भी प्रोफ़ाइल सार्वजनिक होने से पहले सत्यापित की जाती है।
              </li>
              <li>
                अनधिकृत पहुंच रोकने के लिए तकनीकी सुरक्षा उपाय अपनाए गए हैं।
              </li>
            </ul>

            <h3 className="text-xl font-semibold mt-8 border-b pb-2">
              5. उपयोगकर्ता अधिकार
            </h3>
            <ul className="list-disc list-inside mt-4 space-y-2 text-muted-foreground">
              <li>
                सेवा प्रदाता अपनी प्रोफ़ाइल हटाने या संशोधित करने का अनुरोध कर
                सकते हैं।
              </li>
              <li>अनुमोदन के बाद प्रोफ़ाइल हटाई जा सकती है।</li>
            </ul>

            <h3 className="text-xl font-semibold mt-8 border-b pb-2">
              6. नीति में संशोधन
            </h3>
            <p className="mt-4 text-muted-foreground">
              Harivant समय-समय पर इस डेटा सुरक्षा घोषणा में संशोधन कर सकता है।
              संशोधित नीति ऐप या वेबसाइट पर प्रकाशित होते ही प्रभावी होगी।
            </p>

            <h3 className="text-xl font-semibold mt-8 border-b pb-2">
              महत्वपूर्ण घोषणा
            </h3>
            <p className="mt-4 font-semibold text-muted-foreground">
              इस ऐप का उपयोग करके उपयोगकर्ता इन नीतियों से सहमति प्रदान करता है।
            </p>
          </>
        )}
      </div>
    </div>
  );
}
