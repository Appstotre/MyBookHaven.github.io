import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const Terms = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto prose prose-slate">
          <h1 className="text-4xl font-bold mb-8">Terms and Conditions</h1>
          
          <p className="text-muted-foreground mb-6">
            Last updated: January 2025
          </p>

          <h2 className="text-2xl font-bold mt-8 mb-4">Agreement to Terms</h2>
          <p className="text-muted-foreground mb-4">
            By accessing and using BookHaven's website and services, you agree to be bound by these Terms and Conditions. If you disagree with any part of these terms, you may not access our services.
          </p>

          <h2 className="text-2xl font-bold mt-8 mb-4">Use of Our Service</h2>
          <h3 className="text-xl font-semibold mt-6 mb-3">Account Registration</h3>
          <p className="text-muted-foreground mb-4">
            To make purchases, you must create an account. You are responsible for:
          </p>
          <ul className="list-disc pl-6 mb-4 text-muted-foreground">
            <li>Maintaining the confidentiality of your account credentials</li>
            <li>All activities that occur under your account</li>
            <li>Notifying us immediately of any unauthorized use</li>
            <li>Providing accurate and complete information</li>
          </ul>

          <h3 className="text-xl font-semibold mt-6 mb-3">Acceptable Use</h3>
          <p className="text-muted-foreground mb-4">
            You agree not to:
          </p>
          <ul className="list-disc pl-6 mb-4 text-muted-foreground">
            <li>Use our service for any illegal purpose</li>
            <li>Violate any applicable laws or regulations</li>
            <li>Infringe upon intellectual property rights</li>
            <li>Transmit harmful code or malware</li>
            <li>Attempt to gain unauthorized access to our systems</li>
          </ul>

          <h2 className="text-2xl font-bold mt-8 mb-4">Orders and Payments</h2>
          <h3 className="text-xl font-semibold mt-6 mb-3">Pricing</h3>
          <p className="text-muted-foreground mb-4">
            All prices are displayed in Euros (€) and include applicable taxes unless otherwise stated. We reserve the right to change prices at any time without prior notice.
          </p>

          <h3 className="text-xl font-semibold mt-6 mb-3">Order Acceptance</h3>
          <p className="text-muted-foreground mb-4">
            We reserve the right to refuse or cancel any order for any reason, including:
          </p>
          <ul className="list-disc pl-6 mb-4 text-muted-foreground">
            <li>Product availability</li>
            <li>Errors in pricing or product information</li>
            <li>Suspected fraud or unauthorized transactions</li>
          </ul>

          <h3 className="text-xl font-semibold mt-6 mb-3">Payment</h3>
          <p className="text-muted-foreground mb-4">
            We accept various payment methods. Payment must be received in full before shipping. We use secure payment processing services to protect your financial information.
          </p>

          <h2 className="text-2xl font-bold mt-8 mb-4">Shipping and Delivery</h2>
          <p className="text-muted-foreground mb-4">
            We ship throughout Ireland with free delivery on all orders. Delivery times are estimates and not guaranteed. We are not responsible for delays caused by shipping carriers or customs.
          </p>

          <h2 className="text-2xl font-bold mt-8 mb-4">Returns and Refunds</h2>
          <p className="text-muted-foreground mb-4">
            You have 14 days from receipt to return items in their original condition. Returns must be:
          </p>
          <ul className="list-disc pl-6 mb-4 text-muted-foreground">
            <li>In new, unread condition</li>
            <li>In original packaging</li>
            <li>Accompanied by proof of purchase</li>
          </ul>
          <p className="text-muted-foreground mb-4">
            Refunds will be processed within 7-10 business days after we receive your return.
          </p>

          <h2 className="text-2xl font-bold mt-8 mb-4">Intellectual Property</h2>
          <p className="text-muted-foreground mb-4">
            All content on our website, including text, graphics, logos, images, and software, is the property of BookHaven or its licensors and is protected by copyright and intellectual property laws.
          </p>

          <h2 className="text-2xl font-bold mt-8 mb-4">Limitation of Liability</h2>
          <p className="text-muted-foreground mb-4">
            To the fullest extent permitted by law, BookHaven shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising out of your use of our service.
          </p>

          <h2 className="text-2xl font-bold mt-8 mb-4">Disclaimers</h2>
          <p className="text-muted-foreground mb-4">
            Our service is provided "as is" without warranties of any kind, either express or implied. We do not guarantee that our service will be uninterrupted, secure, or error-free.
          </p>

          <h2 className="text-2xl font-bold mt-8 mb-4">Governing Law</h2>
          <p className="text-muted-foreground mb-4">
            These Terms shall be governed by and construed in accordance with the laws of Ireland, without regard to its conflict of law provisions.
          </p>

          <h2 className="text-2xl font-bold mt-8 mb-4">Changes to Terms</h2>
          <p className="text-muted-foreground mb-4">
            We reserve the right to modify these Terms at any time. We will notify users of any material changes by posting the new Terms on this page with an updated "Last updated" date.
          </p>

          <h2 className="text-2xl font-bold mt-8 mb-4">Contact Information</h2>
          <p className="text-muted-foreground mb-4">
            For questions about these Terms, please contact us:
          </p>
          <ul className="list-none mb-4 text-muted-foreground">
            <li>Email: legal@bookhaven.com</li>
            <li>Phone: +353 1 234 5678</li>
            <li>Address: 123 Book Street, Dublin, Ireland</li>
          </ul>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Terms;
