'use client';
import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function PrivacyPage() {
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
            <h1 className="text-3xl font-bold mb-4 text-primary">Privacy Policy</h1>
            <h2 className="text-2xl font-semibold mt-6">
              Harivant Home Services
            </h2>
            <p className="mt-2 text-muted-foreground">
              Effective Date: (1/1/2026)
            </p>
            <p className="mt-4 text-muted-foreground">
              Harivant Home Services respects your privacy. This Privacy Policy
              explains what information our mobile application collects, how it
              is used, and how your information is kept secure.
            </p>

            <h3 className="text-xl font-semibold mt-8 border-b pb-2">
              1. What information do we collect?
            </h3>
            <p className="mt-4 text-muted-foreground">
              When you use Harivant Home Services, we may collect the following
              information:
            </p>
            <ul className="list-disc list-inside mt-3 space-y-1 text-muted-foreground">
              <li>Name</li>
              <li>Mobile Number</li>
              <li>
                Type of service (e.g., plumber, electrician, carpenter, etc.)
              </li>
              <li>Area / locality (area-level only, not GPS location)</li>
            </ul>
            <p className="mt-4 text-muted-foreground">
              This information is collected specifically from users who register
              to provide services (Service Providers).
            </p>

            <h3 className="text-xl font-semibold mt-8 border-b pb-2">
              2. Why do we collect this information?
            </h3>
            <p className="mt-4 text-muted-foreground">
              The collected information is used for the following purposes:
            </p>
            <ul className="list-disc list-inside mt-3 space-y-1 text-muted-foreground">
              <li>
                To show users available service providers in their vicinity.
              </li>
              <li>For identification and verification of service providers.</li>
              <li>
                To improve the application's functionality and user experience.
              </li>
            </ul>

            <h3 className="text-xl font-semibold mt-8 border-b pb-2">
              3. What we do not do
            </h3>
            <p className="mt-4 text-muted-foreground">Harivant Home Services:</p>
            <ul className="list-disc list-inside mt-3 space-y-1 text-muted-foreground">
              <li>Does not collect any form of payment.</li>
              <li>Does not send any OTP spam.</li>
              <li>
                Does not require mandatory login for service consumers.
              </li>
            </ul>

            <h3 className="text-xl font-semibold mt-8 border-b pb-2">
              4. Advertisements
            </h3>
            <p className="mt-4 text-muted-foreground">
              In the future, third-party advertising services (like Google
              AdMob) may be added to Harivant Home Services.
            </p>
            <ul className="list-disc list-inside mt-3 space-y-1 text-muted-foreground">
              <li>
                These advertising services may collect limited information (such
                as device information or advertising ID) according to their own
                Privacy Policies.
              </li>
              <li>
                Harivant Home Services does not share personal information
                (name, mobile number, etc.) with advertising companies.
              </li>
            </ul>

            <h3 className="text-xl font-semibold mt-8 border-b pb-2">
              5. Data Sharing
            </h3>
            <ul className="list-disc list-inside mt-4 space-y-1 text-muted-foreground">
              <li>
                Users' personal information is not shared with any third party.
              </li>
              <li>
                Service providers' information is displayed only within the app
                for the purpose of showing services.
              </li>
            </ul>

            <h3 className="text-xl font-semibold mt-8 border-b pb-2">
              6. Role of the Admin
            </h3>
            <p className="mt-4 text-muted-foreground">
              All service provider profiles in Harivant Home Services:
            </p>
            <ul className="list-disc list-inside mt-3 space-y-1 text-muted-foreground">
              <li>First undergo an Admin review.</li>
              <li>
                The Admin has the right to approve, reject, or disable a
                profile.
              </li>
              <li>
                No service provider is publicly visible without approval.
              </li>
            </ul>

            <h3 className="text-xl font-semibold mt-8 border-b pb-2">
              7. Data Security
            </h3>
            <ul className="list-disc list-inside mt-4 space-y-1 text-muted-foreground">
              <li>We store user information on a secure server.</li>
              <li>
                Appropriate technical measures are taken to protect against
                unauthorized access, misuse, or disclosure.
              </li>
            </ul>

            <h3 className="text-xl font-semibold mt-8 border-b pb-2">
              8. Right to Data Deletion
            </h3>
            <p className="mt-4 text-muted-foreground">
              If a user wishes to have their data deleted, they can contact us
              at the email address below:
            </p>
            <p className="mt-2 text-muted-foreground">
              📧 Email: (Enter your official support email here)
            </p>
            <p className="mt-4 text-muted-foreground">
              Upon receiving a data deletion request, the data will be deleted
              after proper verification.
            </p>

            <h3 className="text-xl font-semibold mt-8 border-b pb-2">
              9. Children's Privacy
            </h3>
            <p className="mt-4 text-muted-foreground">
              Harivant Home Services is not intended for use by children under
              the age of 18. We do not knowingly collect any personal information
              from children.
            </p>

            <h3 className="text-xl font-semibold mt-8 border-b pb-2">
              10. Changes to the Privacy Policy
            </h3>
            <p className="mt-4 text-muted-foreground">
              We may update this Privacy Policy from time to time. Any changes
              will be posted on this page, and the new policy will be effective
              upon publication.
            </p>

            <h3 className="text-xl font-semibold mt-8 border-b pb-2">
              11. Contact Us
            </h3>
            <p className="mt-4 text-muted-foreground">
              If you have any questions or suggestions regarding this Privacy
              Policy, you can contact us:
            </p>
            <p className="mt-2 text-muted-foreground">
              📧 Email: (harivant77@gmail.com)
            </p>
          </>
        ) : (
          <>
            <h1 className="text-3xl font-bold mb-4 text-primary">Privacy Policy</h1>
            <h2 className="text-2xl font-semibold mt-6">
              Harivant Home Services
            </h2>
            <p className="mt-2 text-muted-foreground">
              Effective Date: (1/1/2026)
            </p>
            <p className="mt-4 text-muted-foreground">
              Harivant Home Services आपकी privacy का सम्मान करता है। यह Privacy
              Policy बताती है कि हमारा मोबाइल एप्लिकेशन कौन-सी जानकारी एकत्र
              करता है, उसका उपयोग कैसे किया जाता है, और आपकी जानकारी कैसे सुरक्षित
              रखी जाती है।
            </p>

            <h3 className="text-xl font-semibold mt-8 border-b pb-2">
              1. हम कौन-सी जानकारी एकत्र करते हैं
            </h3>
            <p className="mt-4 text-muted-foreground">
              जब आप Harivant Home Services का उपयोग करते हैं, तो हम निम्नलिखित
              जानकारी एकत्र कर सकते हैं:
            </p>
            <ul className="list-disc list-inside mt-3 space-y-1 text-muted-foreground">
              <li>नाम</li>
              <li>मोबाइल नंबर</li>
              <li>
                सेवा का प्रकार (जैसे plumber, electrician, carpenter आदि)
              </li>
              <li>इलाका / locality (केवल area-level, GPS location नहीं)</li>
            </ul>
            <p className="mt-4 text-muted-foreground">
              यह जानकारी विशेष रूप से उन उपयोगकर्ताओं से ली जाती है जो सेवा देने
              (Service Provider) के लिए पंजीकरण करते हैं।
            </p>

            <h3 className="text-xl font-semibold mt-8 border-b pb-2">
              2. हम यह जानकारी क्यों एकत्र करते हैं
            </h3>
            <p className="mt-4 text-muted-foreground">
              एकत्र की गई जानकारी का उपयोग निम्न उद्देश्यों के लिए किया जाता है:
            </p>
            <ul className="list-disc list-inside mt-3 space-y-1 text-muted-foreground">
              <li>
                उपयोगकर्ताओं को उनके आसपास उपलब्ध सेवा प्रदाताओं को दिखाने के लिए
              </li>
              <li>सेवा प्रदाताओं की पहचान और सत्यापन के लिए</li>
              <li>
                एप्लिकेशन की कार्यक्षमता और उपयोगकर्ता अनुभव बेहतर बनाने के लिए
              </li>
            </ul>

            <h3 className="text-xl font-semibold mt-8 border-b pb-2">
              3. हम क्या नहीं करते
            </h3>
            <p className="mt-4 text-muted-foreground">
              Harivant Home Services:
            </p>
            <ul className="list-disc list-inside mt-3 space-y-1 text-muted-foreground">
              <li>किसी भी प्रकार का भुगतान (payment) एकत्र नहीं करता</li>
              <li>किसी भी प्रकार का OTP spam नहीं भेजता</li>
              <li>
                सेवा लेने वाले उपयोगकर्ताओं से अनिवार्य login नहीं करवाता
              </li>
            </ul>

            <h3 className="text-xl font-semibold mt-8 border-b pb-2">
              4. विज्ञापन (Advertisements)
            </h3>
            <p className="mt-4 text-muted-foreground">
              भविष्य में Harivant Home Services में third-party advertising
              services (जैसे Google AdMob) जोड़ी जा सकती हैं।
            </p>
            <ul className="list-disc list-inside mt-3 space-y-1 text-muted-foreground">
              <li>
                ये विज्ञापन सेवाएँ अपनी Privacy Policy के अनुसार सीमित जानकारी
                (जैसे device information या advertising ID) एकत्र कर सकती हैं
              </li>
              <li>
                Harivant Home Services व्यक्तिगत जानकारी (नाम, मोबाइल नंबर आदि)
                विज्ञापन कंपनियों के साथ साझा नहीं करता
              </li>
            </ul>

            <h3 className="text-xl font-semibold mt-8 border-b pb-2">
              5. जानकारी का साझा करना (Data Sharing)
            </h3>
            <ul className="list-disc list-inside mt-4 space-y-1 text-muted-foreground">
              <li>
                उपयोगकर्ताओं की व्यक्तिगत जानकारी किसी भी third party के साथ साझा
                नहीं की जाती
              </li>
              <li>
                सेवा प्रदाताओं की जानकारी केवल ऐप के भीतर सेवा दिखाने के उद्देश्य
                से प्रदर्शित की जाती है
              </li>
            </ul>

            <h3 className="text-xl font-semibold mt-8 border-b pb-2">
              6. Admin की भूमिका
            </h3>
            <p className="mt-4 text-muted-foreground">
              Harivant Home Services में सभी सेवा प्रदाता प्रोफाइल:
            </p>
            <ul className="list-disc list-inside mt-3 space-y-1 text-muted-foreground">
              <li>पहले Admin review से गुजरते हैं</li>
              <li>
                Admin को प्रोफाइल approve, reject या disable करने का अधिकार होता
                है
              </li>
              <li>
                बिना approval के कोई भी सेवा प्रदाता सार्वजनिक रूप से दिखाई नहीं
                देता
              </li>
            </ul>

            <h3 className="text-xl font-semibold mt-8 border-b pb-2">
              7. डेटा की सुरक्षा (Data Security)
            </h3>
            <ul className="list-disc list-inside mt-4 space-y-1 text-muted-foreground">
              <li>
                हम उपयोगकर्ता की जानकारी को सुरक्षित server पर संग्रहीत करते हैं
              </li>
              <li>
                अनधिकृत access, misuse या disclosure से बचाव के लिए उचित तकनीकी
                उपाय अपनाए जाते हैं
              </li>
            </ul>

            <h3 className="text-xl font-semibold mt-8 border-b pb-2">
              8. डेटा हटाने का अधिकार (Data Deletion)
            </h3>
            <p className="mt-4 text-muted-foreground">
              यदि कोई उपयोगकर्ता अपना डेटा हटवाना चाहता है, तो वह हमें नीचे दिए
              गए ई-मेल पते पर संपर्क कर सकता है:
            </p>
            <p className="mt-2 text-muted-foreground">
              📧 Email: (यहाँ अपना official support email डालना)
            </p>
            <p className="mt-4 text-muted-foreground">
              डेटा हटाने का अनुरोध प्राप्त होने पर, उचित सत्यापन के बाद डेटा हटा
              दिया जाएगा।
            </p>

            <h3 className="text-xl font-semibold mt-8 border-b pb-2">
              9. बच्चों की गोपनीयता
            </h3>
            <p className="mt-4 text-muted-foreground">
              Harivant Home Services का उपयोग 18 वर्ष से कम आयु के बच्चों के लिए
              नहीं है। हम जानबूझकर बच्चों से कोई व्यक्तिगत जानकारी एकत्र नहीं
              करते।
            </p>

            <h3 className="text-xl font-semibold mt-8 border-b pb-2">
              10. Privacy Policy में बदलाव
            </h3>
            <p className="mt-4 text-muted-foreground">
              हम समय-समय पर इस Privacy Policy को अपडेट कर सकते हैं। किसी भी बदलाव
              के बाद नई नीति इसी पेज पर प्रकाशित की जाएगी।
            </p>

            <h3 className="text-xl font-semibold mt-8 border-b pb-2">
              11. संपर्क करें
            </h3>
            <p className="mt-4 text-muted-foreground">
              यदि इस Privacy Policy से संबंधित कोई प्रश्न या सुझाव हो, तो आप हमसे
              संपर्क कर सकते हैं:
            </p>
            <p className="mt-2 text-muted-foreground">
              📧 Email: (harivant77@gmail.com)
            </p>
          </>
        )}
      </div>
    </div>
  );
}
