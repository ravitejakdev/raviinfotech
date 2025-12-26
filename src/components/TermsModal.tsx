import { ReactNode } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';

interface TermsModalProps {
  children: ReactNode;
}

const TermsModal = ({ children }: TermsModalProps) => {
  return (
    <Dialog>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[85vh] p-0 gap-0">
        <DialogHeader className="p-6 pb-4 border-b border-border">
          <DialogTitle className="font-display text-xl">
            Ravi Infotech – Terms & Conditions & Consultation Agreement
          </DialogTitle>
        </DialogHeader>

        <ScrollArea className="flex-1 max-h-[55vh]">
          <div className="p-6 space-y-6 text-sm text-muted-foreground leading-relaxed">
            <p>
              Welcome to <strong className="text-foreground">Ravi Infotech</strong> ("we," "our," "us"). 
              These Terms and Conditions ("Terms") govern your use of our website and our digital services 
              including web development, automation, and custom digital solutions. By accessing our website 
              or engaging with our services, you agree to these Terms. If you do not agree, please discontinue use.
            </p>

            <Separator />

            <section>
              <h4 className="text-foreground font-semibold mb-3">1. Use of Website & Services</h4>
              <ul className="list-disc pl-5 space-y-2">
                <li>You must be at least 18 years old to use our services.</li>
                <li>You agree to provide accurate, complete, and updated information when interacting with us.</li>
                <li>Unauthorized use of our website or services may give rise to a claim for damages and/or be a criminal offense.</li>
              </ul>
            </section>

            <section>
              <h4 className="text-foreground font-semibold mb-3">2. Intellectual Property</h4>
              <ul className="list-disc pl-5 space-y-2">
                <li>All content on this website, including text, graphics, logos, images, videos, and software, is the property of Ravi Infotech or licensed to us.</li>
                <li>You may not reproduce, distribute, or exploit any content without prior written consent.</li>
                <li>Client-owned materials (e.g., logos, content) remain the property of the client, but we may use them in portfolios or case studies unless agreed otherwise.</li>
              </ul>
            </section>

            <section>
              <h4 className="text-foreground font-semibold mb-3">3. Service Terms</h4>
              <ul className="list-disc pl-5 space-y-2">
                <li>Project timelines, deliverables, and fees will be outlined in individual contracts or proposals.</li>
                <li>Any changes in scope, requirements, or deliverables may result in additional costs.</li>
                <li>We reserve the right to decline projects that involve unlawful, harmful, or unethical content.</li>
              </ul>
            </section>

            <section>
              <h4 className="text-foreground font-semibold mb-3">4. Payment Terms</h4>
              <ul className="list-disc pl-5 space-y-2">
                <li>Payments must be made according to the invoice or contract terms.</li>
                <li>Delayed payments may result in service suspension or additional late fees.</li>
                <li>All fees paid are <strong className="text-foreground">non-refundable</strong> unless explicitly stated in the agreement.</li>
              </ul>
            </section>

            <section>
              <h4 className="text-foreground font-semibold mb-3">5. Third-Party Services</h4>
              <ul className="list-disc pl-5 space-y-2">
                <li>We may use third-party platforms for certain services and integrations.</li>
                <li>We are not responsible for the policies, downtime, or actions of these third parties.</li>
                <li>Clients are responsible for complying with third-party terms when using our services.</li>
              </ul>
            </section>

            <section>
              <h4 className="text-foreground font-semibold mb-3">6. Limitation of Liability</h4>
              <ul className="list-disc pl-5 space-y-2">
                <li>We strive to provide high-quality digital services, but we do not guarantee specific results (e.g., top search engine rankings, exact ROI).</li>
                <li>To the maximum extent permitted by law, Ravi Infotech shall not be liable for any indirect, incidental, or consequential damages arising from the use of our website or services.</li>
              </ul>
            </section>

            <section>
              <h4 className="text-foreground font-semibold mb-3">7. Confidentiality</h4>
              <ul className="list-disc pl-5 space-y-2">
                <li>Both parties agree to keep all non-public business, technical, or financial information confidential.</li>
                <li>Confidentiality obligations do not apply to information already public or lawfully obtained.</li>
              </ul>
            </section>

            <section>
              <h4 className="text-foreground font-semibold mb-3">8. Termination</h4>
              <ul className="list-disc pl-5 space-y-2">
                <li>Either party may terminate a service agreement with written notice, subject to the terms in the signed contract.</li>
                <li>We may immediately suspend or terminate access to services if you violate these Terms.</li>
              </ul>
            </section>

            <section>
              <h4 className="text-foreground font-semibold mb-3">9. Governing Law</h4>
              <ul className="list-disc pl-5 space-y-2">
                <li>These Terms shall be governed by and construed in accordance with the laws of <strong className="text-foreground">India</strong>.</li>
                <li>Any disputes will be resolved exclusively in the competent courts of <strong className="text-foreground">Bhagalpur, India</strong>.</li>
              </ul>
            </section>

            <section>
              <h4 className="text-foreground font-semibold mb-3">10. Changes to Terms</h4>
              <ul className="list-disc pl-5 space-y-2">
                <li>We may update these Terms from time to time. Updates will be posted on this page with a revised effective date.</li>
                <li>Continued use of our website or services after changes indicates acceptance of the updated Terms.</li>
              </ul>
            </section>

            <Separator />

            <section>
              <h4 className="text-foreground font-semibold mb-3">Consultation Agreement</h4>
              <p className="mb-3">
                By submitting a consultation request through our website, you acknowledge and agree to the following:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>The consultation form is used for initial project discussions only.</li>
                <li>Submitting a consultation request does not constitute a binding agreement or payment obligation.</li>
                <li>All project agreements, pricing, and deliverables will be discussed and confirmed in writing before any work commences.</li>
                <li>Information provided in the consultation form will be used solely for project evaluation and communication purposes.</li>
              </ul>
            </section>

            <Separator />

            <section className="text-xs">
              <p className="text-muted-foreground">
                <strong className="text-foreground">Contact:</strong> Bhagalpur, India
              </p>
              <p className="text-muted-foreground mt-2">
                Last updated: December 2024
              </p>
            </section>
          </div>
        </ScrollArea>

        <DialogFooter className="p-6 pt-4 border-t border-border">
          <DialogTrigger asChild>
            <Button className="w-full">I Understand</Button>
          </DialogTrigger>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default TermsModal;
