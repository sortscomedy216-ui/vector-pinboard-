'use client';
import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function TermsPage() {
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
            <h1 className="text-3xl font-bold mb-4 text-primary">Terms & Conditions</h1>
            <h2 className="text-2xl font-semibold mt-6">
              Harivant Home Services
            </h2>
            <p className="mt-2 text-muted-foreground">
              Effective Date: [Insert Date Here]
            </p>

            <h3 className="text-xl font-semibold mt-8 border-b pb-2">
              1. Nature of the Platform
            </h3>
            <ul className="list-disc list-inside mt-4 space-y-2 text-muted-foreground">
              <li>
                Harivant Home Services is solely a digital connecting platform
                that connects customers with independent service providers
                (e.g., plumbers, electricians, carpenters, painters, etc.).
              </li>
              <li>
                Harivant does not provide any services itself, nor is it an
                employer of any service provider.
              </li>
            </ul>

            <h3 className="text-xl font-semibold mt-8 border-b pb-2">
              2. Service Quality and Responsibility
            </h3>
            <ul className="list-disc list-inside mt-4 space-y-2 text-muted-foreground">
              <li>
                The complete responsibility for the quality, timeliness,
                conduct, pricing, or outcome of any work will lie with the
                respective service provider.
              </li>
              <li>
                Harivant does not guarantee the quality, safety, reliability, or
                suitability of any service.
              </li>
            </ul>

            <h3 className="text-xl font-semibold mt-8 border-b pb-2">
              3. Payment and Transactions
            </h3>
            <ul className="list-disc list-inside mt-4 space-y-2 text-muted-foreground">
              <li>
                Payments, pricing, and other financial transactions between the
                customer and the service provider will be handled directly
                between them.
              </li>
              <li>
                Harivant will not be responsible for any financial dispute,
                fraud, delay, or payment-related issue.
              </li>
            </ul>

            <h3 className="text-xl font-semibold mt-8 border-b pb-2">
              4. Disputes and Legal Liability
            </h3>
            <ul className="list-disc list-inside mt-4 space-y-2 text-muted-foreground">
              <li>
                Any dispute, damage, loss, accident, legal claim, or criminal
                incident arising between a customer and a service provider will
                be within their mutual scope.
              </li>
              <li>
                Harivant will not be held responsible in any such circumstances.
              </li>
            </ul>

            <h3 className="text-xl font-semibold mt-8 border-b pb-2">
              5. Profile Verification and Approval
            </h3>
            <ul className="list-disc list-inside mt-4 space-y-2 text-muted-foreground">
              <li>
                All service provider profiles will initially be in a "Pending
                Approval" state.
              </li>
              <li>
                A profile will be displayed publicly only after approval by the
                Admin.
              </li>
              <li>
                Harivant reserves the full right to reject, suspend, or remove
                any profile without providing a reason.
              </li>
            </ul>

            <h3 className="text-xl font-semibold mt-8 border-b pb-2">
              6. Incorrect or Fake Information
            </h3>
            <p className="mt-4 text-muted-foreground">
              If a service provider provides incorrect, misleading, incomplete,
              or fraudulent information, Harivant has the right to remove or
              permanently suspend their account with immediate effect.
            </p>

            <h3 className="text-xl font-semibold mt-8 border-b pb-2">
              7. Admin's Decision
            </h3>
            <p className="mt-4 text-muted-foreground">
              In any matter related to complaints, profile approval, rejection,
              suspension, or platform usage, the Admin's decision will be final
              and binding.
            </p>

            <h3 className="text-xl font-semibold mt-8 border-b pb-2">
              8. Amendments to Terms
            </h3>
            <p className="mt-4 text-muted-foreground">
              Harivant reserves the right to amend these terms and conditions
              from time to time. The revised terms will be considered effective
              as soon as they are published on the website/app.
            </p>

            <h3 className="text-xl font-semibold mt-8 border-b pb-2">
              Important Declaration
            </h3>
            <p className="mt-4 font-semibold text-muted-foreground">
              By using this platform, the user acknowledges that they agree to
              these terms and conditions.
            </p>
          </>
        ) : (
          <>
            <h1 className="text-3xl font-bold mb-4 text-primary">
              नियम एवं शर्तें (Terms & Conditions)
            </h1>
            <h2 className="text-2xl font-semibold mt-6">
              Harivant Home Services
            </h2>
            <p className="mt-2 text-muted-foreground">
              प्रभावी तिथि (Effective Date): [यहाँ तारीख डालें]
            </p>

            <h3 className="text-xl font-semibold mt-8 border-b pb-2">
              1. प्लेटफ़ॉर्म की प्रकृति
            </h3>
            <ul className="list-disc list-inside mt-4 space-y-2 text-muted-foreground">
              <li>
                Harivant Home Services केवल एक डिजिटल कनेक्टिंग प्लेटफ़ॉर्म है,
                जो ग्राहकों और स्वतंत्र सेवा प्रदाताओं (जैसे प्लंबर,
                इलेक्ट्रीशियन, बढ़ई, पेंटर आदि) को आपस में जोड़ता है।
              </li>
              <li>
                Harivant स्वयं किसी भी प्रकार की सेवा प्रदान नहीं करता और न ही
                किसी सेवा प्रदाता का नियोक्ता (Employer) है।
              </li>
            </ul>

            <h3 className="text-xl font-semibold mt-8 border-b pb-2">
              2. सेवा की गुणवत्ता और जिम्मेदारी
            </h3>
            <ul className="list-disc list-inside mt-4 space-y-2 text-muted-foreground">
              <li>
                किसी भी कार्य की गुणवत्ता, समय-सीमा, व्यवहार, मूल्य निर्धारण या
                परिणाम की पूर्ण जिम्मेदारी संबंधित सेवा प्रदाता की होगी।
              </li>
              <li>
                Harivant किसी भी सेवा की गुणवत्ता, सुरक्षा, विश्वसनीयता या
                उपयुक्तता की गारंटी नहीं देता।
              </li>
            </ul>

            <h3 className="text-xl font-semibold mt-8 border-b pb-2">
              3. भुगतान एवं लेन-देन
            </h3>
            <ul className="list-disc list-inside mt-4 space-y-2 text-muted-foreground">
              <li>
                ग्राहक और सेवा प्रदाता के बीच होने वाला भुगतान, मूल्य निर्धारण और
                अन्य आर्थिक लेन-देन सीधे उनके बीच होगा।
              </li>
              <li>
                Harivant किसी भी वित्तीय विवाद, धोखाधड़ी, देरी या भुगतान से
                संबंधित समस्या के लिए जिम्मेदार नहीं होगा।
              </li>
            </ul>

            <h3 className="text-xl font-semibold mt-8 border-b pb-2">
              4. विवाद और कानूनी उत्तरदायित्व
            </h3>
            <ul className="list-disc list-inside mt-4 space-y-2 text-muted-foreground">
              <li>
                ग्राहक और सेवा प्रदाता के बीच उत्पन्न किसी भी प्रकार का विवाद,
                नुकसान, हानि, दुर्घटना, कानूनी दावा या आपराधिक घटना उनके आपसी
                दायरे में होगी।
              </li>
              <li>
                ऐसी किसी भी परिस्थिति में Harivant को जिम्मेदार नहीं ठहराया
                जाएगा।
              </li>
            </ul>

            <h3 className="text-xl font-semibold mt-8 border-b pb-2">
              5. प्रोफ़ाइल सत्यापन और स्वीकृति
            </h3>
            <ul className="list-disc list-inside mt-4 space-y-2 text-muted-foreground">
              <li>
                सभी सेवा प्रदाताओं की प्रोफ़ाइल प्रारंभ में “Pending Approval”
                स्थिति में रहेगी।
              </li>
              <li>
                प्रोफ़ाइल केवल Admin की स्वीकृति के बाद ही सार्वजनिक रूप से
                प्रदर्शित की जाएगी।
              </li>
              <li>
                Harivant को किसी भी प्रोफ़ाइल को बिना कारण बताए अस्वीकार, निलंबित
                या हटाने का पूर्ण अधिकार है।
              </li>
            </ul>

            <h3 className="text-xl font-semibold mt-8 border-b pb-2">
              6. गलत या फर्जी जानकारी
            </h3>
            <p className="mt-4 text-muted-foreground">
              यदि कोई सेवा प्रदाता गलत, भ्रामक, अपूर्ण या फर्जी जानकारी प्रदान
              करता है, तो Harivant को उसका खाता तत्काल प्रभाव से हटाने या स्थायी
              रूप से निलंबित करने का अधिकार है।
            </p>

            <h3 className="text-xl font-semibold mt-8 border-b pb-2">
              7. Admin का निर्णय
            </h3>
            <p className="mt-4 text-muted-foreground">
              किसी भी शिकायत, प्रोफ़ाइल स्वीकृति, अस्वीकृति, निलंबन या
              प्लेटफ़ॉर्म उपयोग से संबंधित मामले में Admin का निर्णय अंतिम और
              बाध्यकारी होगा।
            </p>

            <h3 className="text-xl font-semibold mt-8 border-b pb-2">
              8. शर्तों में संशोधन
            </h3>
            <p className="mt-4 text-muted-foreground">
              Harivant समय-समय पर इन नियमों एवं शर्तों में संशोधन करने का अधिकार
              सुरक्षित रखता है। संशोधित शर्तें वेबसाइट/ऐप पर प्रकाशित होते ही
              प्रभावी मानी जाएँगी।
            </p>

            <h3 className="text-xl font-semibold mt-8 border-b pb-2">
              महत्वपूर्ण घोषणा
            </h3>
            <p className="mt-4 font-semibold text-muted-foreground">
              इस प्लेटफ़ॉर्म का उपयोग करके उपयोगकर्ता यह स्वीकार करता है कि वह इन
              नियमों एवं शर्तों से सहमत है।
            </p>
          </>
        )}
      </div>
    </div>
  );
}
