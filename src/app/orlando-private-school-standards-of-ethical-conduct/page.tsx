"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import LegalSection from '@/components/legal/LegalSection';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import FooterBase from '@/components/sections/footer/FooterBase';

export default function EthicalConductPage() {
  const navItems = [
    { name: "Home", id: "#home" },
    { name: "About", id: "#about" },
    { name: "Academics", id: "#academics" },
    { name: "Admissions", id: "#admissions" },
    { name: "Student Life", id: "#student-life" },
    { name: "Tuition", id: "#tuition" },
    { name: "Ethical Conduct", id: "/orlando-private-school-standards-of-ethical-conduct" },
    
    { name: "Contact", id: "#contact-us" }
  ];

  const footerColumns = [
    {
      title: "Quick Links",      items: [
        { label: "Home", href: "#home" },
        { label: "About Us", href: "#about" },
        { label: "Academics", href: "#academics" },
        { label: "Admissions", href: "#admissions" },
        { label: "Tuition", href: "#tuition" },
        { label: "Ethical Conduct", href: "/orlando-private-school-standards-of-ethical-conduct" },
        
        { label: "Contact", href: "#contact-us" }
      ]
    },
    {
      title: "Contact Us",      items: [
        { label: "4607 Pinehills Orlando Fl 32808", href: "https://www.google.com/maps/search/4607+Pinehills+Orlando+Fl+32808" },
        { label: "info@orlandoprivateschool.com", href: "mailto:info@orlandoprivateschool.com" },
        { label: "(407) 555-1234", href: "tel:+14075551234" },
        { label: "Office Hours: Mon-Fri, 8 AM - 4 PM", href: "#" }
      ]
    }
  ];

  return (
    <ThemeProvider
        defaultButtonVariant="hover-bubble"
        defaultTextAnimation="background-highlight"
        borderRadius="pill"
        contentWidth="mediumLarge"
        sizing="mediumLargeSizeMediumTitles"
        background="noise"
        cardStyle="solid"
        primaryButtonStyle="radial-glow"
        secondaryButtonStyle="solid"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
        <div id="nav" data-section="nav">
          <NavbarLayoutFloatingOverlay
            navItems={navItems}
            logoSrc="http://img.b2bpic.net/free-photo/delaware-flag-with-banner_187299-35477.jpg"
            logoAlt="Orlando Private School Logo"
            brandName="Orlando Private School"
            button={{ text: "Schedule a Tour", href: "#contact-us" }}
          />
        </div>

        <div id="ethical-conduct-content" data-section="ethical-conduct-content" className="py-40">
          <LegalSection
            layout="page"
            title="Orlando Private School Standards of Ethical Conduct"
            sections={[
              {
                heading: "",                content: [{
                  type: "paragraph",                  text: "The Orlando Private School is committed to upholding the highest standards of ethical conduct in all aspects of its operations, fostering a community built on integrity, respect, and responsibility. These standards apply to all administrators, faculty, staff, students, parents, and volunteers."
                }]
              },
              {
                heading: "Training Requirement",                content: [{
                  type: "paragraph",                  text: "All instructional personnel and school administrators are required to complete annual training on the standards of ethical conduct. This training emphasizes professional responsibilities, maintaining appropriate relationships with students, and identifying and reporting misconduct."
                }]
              },
              {
                heading: "Reporting Misconduct by Instructional Personnel and Administrators",                content: [
                  {
                    type: "paragraph",                    text: "All employees, educational support employees, and administrators have an affirmative obligation to report all actual or suspected misconduct by instructional personnel and school administrators which affects the health, safety, or welfare of a student. A failure to report misconduct may result in disciplinary action up to and including termination of employment and revocation of an educator’s certificate."
                  },
                  {
                    type: "paragraph",                    text: "Reports of misconduct should be made to [Name of School Official/Department, e.g., the School Principal or Human Resources]. The contact information for reporting misconduct is [Phone Number] or [Email Address]."
                  }
                ]
              },
              {
                heading: "Reporting Child Abuse, Abandonment or Neglect",                content: [
                  {
                    type: "paragraph",                    text: "All employees and administrators have an affirmative obligation to report all actual or suspected cases of child abuse, abandonment, or neglect. Failure to report may result in civil and criminal penalties. The Florida Abuse Hotline can be reached at 1-800-96-ABUSE (1-800-962-2873)."
                  },
                  {
                    type: "paragraph",                    text: "The following acts are prohibited and should be reported:"
                  },
                  {
                    type: "list",                    items: [
                      "Any instructional personnel or school administrator who is found to have committed any act of child abuse, abandonment, or neglect; any sex act; unlawful carnal knowledge; or an unlawful exhibition of his or her sexual organs on school grounds or during a school-related activity will be permanently banned from employment in any position requiring direct contact with students.",                      "Any instructional personnel or school administrator who is found to have had unlawful carnal knowledge of a student, or engaged in any sex act with a student, regardless of the student's age or consent, will be reported to the Florida Department of Education, Office of Professional Practices, for investigation and potential revocation of their educator’s certificate."
                    ]
                  }
                ]
              },
              {
                heading: "Liability Protections",                content: [
                  {
                    type: "paragraph",                    text: "Any person, official, or institution participating in good faith in any act authorized by state law related to reporting child abuse, abandonment, or neglect, or who makes a report of child abuse, abandonment, or neglect, or who provides information for such report, is immune from any civil or criminal liability which might otherwise be incurred or imposed."
                  },
                  {
                    type: "paragraph",                    text: "Additionally, an employer who takes adverse personnel action against an employee who has made a good faith report of misconduct to the appropriate authority is liable for damages, attorneys' fees, and court costs."
                  }
                ]
              }
            ]}
          />
        </div>

        <div id="footer" data-section="footer">
          <FooterBase
            columns={footerColumns}
            logoSrc="http://img.b2bpic.net/free-photo/delaware-flag-with-banner_187299-35477.jpg"
            logoAlt="Orlando Private School Logo"
            logoText="Orlando Private School"
            copyrightText="© 2024 Orlando Private School. All rights reserved."
          />
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}