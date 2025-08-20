import Dispatch_Img from "../../assets/dispatch.png";
import Paperwork_Img from "../../assets/paperwork.png";
import Factoring_Img from "../../assets/factoring.png";
import DOT_Img from "../../assets/dot.png";
import Rate_Img from "../../assets/rate.png";
import Company_Img from "../../assets/company.png";
import Management_Img from "../../assets/document.png";
import Invoice_Img from "../../assets/invoice.png";
import TruckAccounting_Img from "../../assets/TruckAccounting.png";
import Freight_Img from "../../assets/freight.png";
import service1 from "../../assets/service1.png";
import service2 from "../../assets/service2.png";
import service3 from "../../assets/service3.png";
import service4 from "../../assets/service4.png";
import service5 from "../../assets/service5.png";
import service6 from "../../assets/service6.png";
import service8 from "../../assets/service8.png";
import service9 from "../../assets/service9.png";
import benefit1 from "../../assets/benefit1.png";
import benefit2 from "../../assets/benefit2.png";
import benefit3 from "../../assets/benefit3.png";
import benefit4 from "../../assets/benefit4.png";
import benefit5 from "../../assets/benefit5.png";
import benefit6 from "../../assets/benefit6.png";
import benefit8 from "../../assets/benefit8.png";
import benefit9 from "../../assets/benefit9.png";
import promo_Img from "../../assets/promo_Img.png";
import ifta_img from "../../assets/ifta.png";

const services = [
  { title: "Document Dispatch Services", slug: "document-dispatch", image: Dispatch_Img,
    content: "Entrust your trucking paperwork to professionals, tending to your owner-operatorship duties instead! We at Global Dispatch know how to do quality and efficient management of a driver’s documentation, sparing you of the irritating documentation issues and giving you the space and time to focus on what you came into the industry for.",
    points: ["Comprehensive paperwork support for owner-operators and fleets", "No long-term contracts or hidden fees", "Personal documentation expert with 24/7 support"],
    buttonLabel: "Get a Free Setup",
    Highlight_title: "Take Control of Your Trucking Documents with",
    paragraph1: "Moving freight is only half the job — managing vital paperwork is the other. Global Dispatch provides a dedicated solution for organizing, delivering, and managing all your trucking documents, so you never miss a deadline, lose a file, or face compliance headaches. With our document dispatch services, you can focus on your business and let us handle the paperwork, so you can focus on your trucks and drivers.",
    paragraph2: "We handle everything from insurance and registration to trip sheets, bills of lading, customs forms, and accident reports, ensuring your operation runs smoothly and you’re always prepared for audits or inspections. We also provide regular compliance checks and document audits to avoid costly mistakes or penalties.",
    Highlight_Img: service1,
    features_title: "for Document Dispatch?",
    features: [
      { heading: "Comprehensive coverage:", text: "we manage every document your business needs, including insurance, registration, IFTA, ELD instructions, logs, and hazmat permits."},
      { heading: "Prompt document delivery:", text: "all files are reviewed and sent to brokers, shippers, and partners without delay, ensuring you get paid on time and stay compliant."},
      { heading: "Secure storage & easy access:", text: "your paperwork is safely stored and instantly retrievable for audits, payments, or business needs."},
      { heading: "Compliance monitoring:", text: "the regular checks ensure that your paperwork meets DOT, FMCSA, IRS, and industry standards."},
      { heading: "Personalized approach:", text: "you will work with a dedicated documentation expert who knows your business inside and out."}
    ],
    includes_title: "What Our Document Dispatch Services Include?",
    includes: [
      { heading: "Handling all paperwork", description: "Preparation, review, and secure delivery of all business-critical paperwork: insurance certificates, authority documents, registration, annual inspections, lease agreements, IFTA, ELD instructions, backup logs, hazmat permits, and more."},
      { heading: "Compliance", description: "Regular compliance checks and document audits to avoid costly mistakes or penalties."},
      { heading: "Real-time tracking", description: "Real-time status updates on outstanding or completed paperwork."},
      { heading: "Customized approach", description: "Custom solutions for owner-operators, fleets, and growing carriers."}
    ],
    step_heading: "How Our Documents Dispatch",
    stepsData: [
      { title: "Quick onboarding:", process: "sign a simple agreement and provide your business details."},
      { title: "Collecting documents:", process: "send paperwork to your Global Dispatch specialist via email, portal, or mobile." },
      { title: "Review & delivery:", process: "we check for accuracy, complete any missing details, and deliver documents to all necessary parties.",},
      { title: "Ongoing management:", process: "we file, track, and audit your paperwork, keeping you organized and compliant."},
      { title: "Secure storage:", process: "your paperwork is safely stored and instantly retrievable for audits, payments, or business needs."},
      { title: "Ongoing management:", process: "we file, track, and audit your paperwork, keeping you organized and compliant."},
    ],
    benefit_title: "Our Document Dispatch",
    benefit_image: benefit1,
    benefits: [
      { heading: "Owner-operators:", text: "Save time, avoid payment delays, and keep your business audit-ready."},
      { heading: "Small fleets:", text: "Ensure every driver and load is covered with complete, organized paperwork."},
      { heading: "Expanding carriers:", text: "Scale confidently with seamless, professional document management."},
      { heading: "Entrepreneurs:", text: "launch a new company with confidence and industry-specific support."}

    ],
  },
  { title: "Trucking Paperwork Services", slug: "trucking-paperwork", image: Paperwork_Img,
    content: "Let the paperwork be taken over to the specialists who have special knowledge and expertise for that. Don’t get stuck with papers, let the Global Dispatch experts get it done for you — we provide the full cycle of paperwork management for owner-operators, letting them concentrate on the road and carry the freight safely. With our paperwork services, you get a dedicated team to handle every document your business needs.",
    points: ["Complete trucking paperwork management", "No long-term contracts or hidden fees", "Personal paperwork specialist with 24/7 support"],
    buttonLabel: "Get a Free Setup",
    Highlight_title: "Eliminate Paperwork Stress with",
    paragraph1: "Trucking is more than just driving—it’s also about staying on top of a mountain of paperwork. With Global Dispatch’s trucking paperwork services, you get a dedicated team to handle every document your business needs. We manage every document required for trucking operations, including broker/carrier packages, W-9s, insurance certificates, rate confirmations, BOLs, waybills, customs paperwork, and more.",
    paragraph2: "From carrier setup and insurance to rate confirmations, bills of lading, and invoicing – we care for every detail. We keep you compliant, organized, and focused on what matters most: running and growing your trucking business. With our paperwork services, you get a dedicated team to handle every document your business needs.",
    Highlight_Img: service2,
    features_title: "for Trucking Paperwork?",
    features: [
      { heading: "All-inclusive coverage:", text: "We manage every document required for trucking operations, including broker/carrier packages, W-9s, insurance certificates, rate confirmations, BOLs, waybills, customs paperwork, and more." },
      { heading: "Accuracy & compliance:", text: "Our team ensures every document is complete, accurate, and meets DOT, FMCSA, and insurance requirements."},
      { heading: "Timely processing:", text: "We prepare, file, and send paperwork promptly to shippers, brokers, and factoring companies, so you never miss a payment or deadline." },
      { heading: "Secure storage & easy retrieval:", text: "Your documents are safely stored and organized for instant access and audit readiness."},
      { heading: "Personalized support:", text: "Work with a dedicated paperwork specialist who knows your business and keeps you informed."}
    ],
    includes_title: "What Our Trucking Paperwork Services Include",
    includes: [
      { heading: "Complete setup", description: "Carrier setup and broker/customer packages" },
      { heading: "Insurance", description: "W-9 and insurance certificates"},
      { heading: "Invoicing", description: "Rate confirmations and invoicing updates"},
      { heading: "Bills", description: "Waybills and bills of lading" },
    ],
    step_heading: "How Our Trucking Paperwork",
    stepsData: [
      { title: " Quick onboarding:", process: "sign a simple agreement and provide your business details."},
      { title: "Collecting documents:", process: "send paperwork to your Global Dispatch specialist via email, portal, or mobile."},
      { title: "Review & delivery:", process: "we check for accuracy, complete any missing details, and deliver documents to all necessary parties."},
      { title: "Ongoing management:", process: "we file, track, and audit your paperwork, keeping you organized and compliant."},
      { title: "Secure storage:", process: "your paperwork is safely stored and instantly retrievable for audits, payments, or business needs."},
      { title: "Ongoing support:", process: "our team is always available to assist you with any questions or concerns."}
    ],
    benefit_title: "Our Trucking Paperwork",
    benefit_image: benefit2,
    benefits: [
      { heading: "Owner-operators:", text: "We free up hours each week for you to avoid payment delays due to missing or late paperwork."},
      { heading: "Small fleets:", text: "We centralize paperwork management and ensure compliance for every driver and load."},
      { heading: "Growing carriers:", text: "We scale confidently with audit-ready paperwork and seamless admin support."},
      { heading: "Entrepreneurs:", text: "Launch a new company with confidence and industry-specific support."}
    ],
  },
  { title: "Freight Factoring", slug: "freight-factoring", image: Factoring_Img,
    content: "Feel sick and tired of having to wait for the customer to pay you? Grab your earnings easily and in no time with Global Dispatch’s freight factoring services – this will allow you to instantly cover your critical expenses such as fuel, truck maintenance, and payroll. With our freight factoring services, you can get up to 90% of your invoice value almost instantly, so you can keep your trucks moving and your business growing without financial stress.",
    points: ["No forced dispatch or hidden fees", "Personal factoring specialist with 24/7 support", "Get up to 90% of invoice value within 24–48 hours"],
    buttonLabel: "Get a Free Setup",
    Highlight_title: "Boost Your Trucking Cash Flow with",
    paragraph1: "Running a successful trucking business means you can’t afford to wait weeks or months for brokers and shippers to pay. Truck maintenance, insurance, payroll, and fuel require immediate cash. With our freight factoring services, you can get up to 90% of your invoice value almost instantly, so you can keep your trucks moving and your business growing without financial stress.",
    paragraph2: "Freight factoring services from Global Dispatch, as a reliable freight factoring company, let you access up to 90% of your invoice value almost instantly, so you can keep your trucks moving and your business growing without financial stress. With Global dispatch, invoices are sold to factoring companies, who manage all follow-ups and collections from your customer.",
    Highlight_Img: service3,
    features_title: "for Freight Factoring?",
    features: [
      { heading: "Instant cash flow:", text: "Get up to 90% of your invoice value within 24–48 hours and get paid within 24-48 hours, not 30-90 days." },
      { heading: "No debt, no loans:", text: "Transparent pricing with no surprises. sell your invoices, don’t borrow against them — no impact on your credit score."},
      { heading: "No non-payment risk:", text: "factoring companies handle collections and absorb non-payment risk. Work with a personal factoring specialist who understands your business."},
      { heading: "Predictable revenue:", text: "know exactly when you’ll get paid, so you can plan payroll, repairs, and expansion. Choose the funding option that works best for your business — whether it's spot factoring or a more traditional approach."},
      { heading: "Flexible options:", text: "factor only the invoices you want, whenever you need a cash boost. Transparent pricing with no surprises. sell your invoices, don’t borrow against them — no impact on your credit score."}
    ],
    includes_title: "What Our Freight Factoring Services Include",
    includes: [
      { heading: "Streamlined cash flow" , description: "Never worry about delayed payments again. Factoring gives you the immediate funds you need to keep your business running smoothly."},
      { heading: "Improved predictability" , description: "With factoring, you always know when and how much you’ll get paid, making it easier to plan for the future and invest in your fleet."},
      { heading: "Debt-free operations" , description: "Factoring is not a loan. You’re simply selling your invoices, so there’s no debt, no interest, and no impact on your credit."},
      { heading: "No more chasing payments" , description: "Let the factoring company handle slow or non-paying customers while you focus on hauling and earning."}
    ],
    step_heading: "How Our Freight Factoring",
    stepsData: [
      { title: "  Haul & invoice:", process: "complete your load and send the invoice to your factoring company."},
      { title: "Get paid fast:", process: "receive up to 90% of your invoice value within 24-48 hours." },
      { title: "Factor collects payment:", process: "the factoring company manages all follow-ups and collections from your customer."},
      { title: "Receive the balance:", process: "once your customer pays, you get the remaining invoice amount minus a small fee."},
      { title: "Ongoing support:", process: "our team is always available to assist you with any questions or concerns."},
      { title: "Flexible options:", process: "choose from a variety of factoring plans that suit your business needs."}
    ],
    benefit_title: "Our Freight Factoring",
    benefit_image: benefit3,
    benefits: [
      { heading: "Owner-operators:", text: "we cover fuel, repairs, and daily expenses without waiting for slow payments."},
      { heading: "Small fleets:", text: "we maintain steady cash flow to pay drivers and expand operations."},
      { heading: "New carriers:", text: "we build a predictable financial foundation and meet loan requirements."},
      { heading: "Freight forwarders:", text: "we help you get paid on time, so you can focus on your business."}
    ],
  },
  { title: "DOT Compliance Services", slug: "dot-compliance", image: DOT_Img,
    content: "Meeting the demands of DOT is a must-have for every truck driver. Too bad DOT’s subtleties and demanding requirements are often difficult to grapple with. But not for the specialists of companies like Global Dispatch — we make you fully compliant with the sophisticated rules of the US Department of Transportation, just get in touch with us and let’s get started today.",
    points: ["End-to-end DOT safety and compliance support", "No long-term contracts or hidden fees", "Personal compliance specialist with 24/7 support"],
    buttonLabel: "Get a Free Setup",
    Highlight_title: "Stay Safe and Compliant with",
    paragraph1: "DOT safety compliance is critical for every trucking business — mistakes or missed paperwork can mean costly penalties, lost loads, or even being taken off the road. With Global Dispatch, you get a dedicated team to manage every aspect of DOT compliance. We provide end-to-end DOT safety and compliance support, ensuring you meet all regulatory requirements and avoid costly penalties.",
    paragraph2: "We cover a large spectrum of DOT compliance services USA drivers need: from driver qualification files to ELD log monitoring and audit preparation. We help you stay ahead of DOT compliance rules, avoid violations, and focus on what you do best: driving and growing your business. We understand that every business is unique. Our team works with you to develop customized compliance strategies that fit your specific needs.",
    Highlight_Img: service4,
    features_title: "for DOT Compliance?",
    features: [
      { heading: "Complete owner-operator DOT compliance coverage:", text: "We handle FMCSA and DOT safety compliance, including driver files, ELD logs, and drug/alcohol testing. We provide end-to-end DOT safety and compliance support, ensuring you meet all regulatory requirements."},
      { heading: "Accurate record-keeping:", text: "Digital driver qualification files, annual updates, and secure storage for all compliance documents. We maintain meticulous records to ensure compliance and facilitate audits, giving you peace of mind."},
      { heading: "ELD log management:", text: "We monitor and recap electronic logs, flagging violations and helping you take corrective action before inspections."},
      { heading: "Audit-ready service:", text: "Be prepared for DOT, FMCSA, IRP, and IFTA audits with organized, up-to-date files. We understand that every business is unique. Our team works with you to develop customized compliance strategies that fit your specific needs."},
      { heading: "Flexible agreements:", text: "Month-to-month service — no restrictive contracts, just reliable compliance support. Our clients have seen significant improvements in their DOT compliance and safety records, thanks to our expert guidance and support."}
    ],
    includes_title: "What Our DOT Compliance Services Include:",
    includes: [
      { heading: "The management of driver’s qualification docs", description: "Creation and management of driver qualification files (driving/employment history, certificates, annual updates)." },
      { heading: "DIY management", description: "Drug and alcohol testing program management."},
      { heading: "Compliance checks", description: "Compliance checks and document audits for FMCSA, DOT, IRP, and IFTA requirements." },
      { heading: "Digital security", description: "Secure digital storage and instant retrieval of all compliance records." }
    ],
    step_heading: "How Our DOT Compliance",
    stepsData: [
      { title: "Easy onboarding:", process: "Sign a simple agreement and provide your business details and driver information."},
      { title: "Collecting documentation:", process: "Send your compliance paperwork to your Global specialist via email, portal, or mobile."},
      { title: "Ongoing monitoring:", process: "We track, update, and audit your compliance files, sending reminders for renewals and deadlines."},
      { title: "Audit preparation:", process: "We organize and prepare your records for any DOT or FMCSA audit, so you’re always inspection-ready."},
      { title: "Ongoing support:", process: "Our team is always available to assist you with any questions or concerns."},
      { title: "Flexible agreements:", process: "Month-to-month service — no restrictive contracts, just reliable compliance support."},
    ],
    benefit_title: "Our DOT Compliance",
    benefit_image: benefit4,
    benefits: [
      { heading: "Owner-operators:", text: "You avoid fines and out-of-service orders with expert support for DOT compliance rules."},
      { heading: "Small fleets:", text: "We keep every driver and vehicle compliant and audit-ready."},
      { heading: "Growing carriers:", text: "We scale confidently with proactive compliance management and support."},
      { heading: "Trucking companies:", text: "We provide end-to-end DOT safety and compliance support, ensuring you meet all regulatory requirements."}
    ],
  },
  { title: "Freight Rate Negotiation Services", slug: "freight-rate-negotiation", image: Rate_Img,
    content: "Less words, more action! Owner-operators are here to carry the freight, not do all the dull and time-consuming talking related to the transportation in which they’re involved. Let us talk, negotiating important details of your work for you. Global Dispatch covers all the negotiation process, shielding you from both big and small talk challenges. We provide the best rates, terms, and conditions for your loads.",
    points: ["Maximize your pay on every load with expert freight negotiation", "Hands-off process for truckers and owner-operators", "Transparent, performance-based pricing — no long-term contracts"],
    buttonLabel: "Get a Free Setup",
    Highlight_title: "Get the Best Freight Rates with",
    paragraph1: "Your time is valuable, and so is your expertise behind the wheel. Don’t leave money on the table by settling for low-paying loads or spending hours negotiating with brokers. At Global Dispatch, we offer expert freight negotiation services that put you in control. We handle the entire negotiation process, ensuring you get the best rates and terms for your loads.",
    paragraph2: "Global Dispatch’s freight rate negotiation service puts experienced professionals in your corner, so you earn more per mile, secure better terms, and build lasting relationships with quality shippers and brokers. With our expert guidance, you can focus on hauling while we handle the calls, emails, and paperwork, allowing you to concentrate on what you do best — operating your truck.",
    Highlight_Img: service5,
    features_title: "for Freight Rate Negotiation?",
    features: [
      { heading: "Expert negotiators:", text: "Our team knows the market and uses real-time analytics to secure the highest possible rates for every load. We handle the entire negotiation process, ensuring you get the best rates and terms for your loads."},
      { heading: "Comprehensive freight negotiation:", text: "We handle all discussions, from negotiating shipping rates to detention pay, layovers, and accessorials — ensuring you’re paid fairly for every job."},
      { heading: "Hands-off process:", text: "You drive, we negotiate. Focus on hauling while we handle the calls, emails, and paperwork. Our team manages the entire negotiation process, allowing you to concentrate on what you do best — operating your truck."},
      { heading: "Personalized service:", text: "We learn your preferred lanes, equipment, and business goals to negotiate rates and terms that fit your operation."},
      { heading: "Transparent pricing:", text: "pay only a percentage of your gross revenue (5–10%) — no monthly fees or hidden costs. We believe in clear, upfront pricing with no hidden fees. Our performance-based model ensures you only pay for the results we deliver." }
    ],
    includes_title: "What Our Freight Rate Negotitation Services Include",
    includes: [
      { heading: "Real-time assistance", description: "Real-time market research and benchmarking for every load" },
      { heading: "Direct negotiation", description: "Direct negotiation with brokers and shippers for top rates and favorable terms."},
      { heading: "Non-stop communication with you", description: "Ongoing communication and reporting so you know your numbers and results." },
      { heading: "Integration with important services", description: "Seamless integration with dispatch, billing, and back-office services." }
    ],
    step_heading: "How Our Freight Rate Negotitation",
    stepsData: [
      { title: "Easy onboarding:", process: "Sign a simple agreement and provide your business details and driver information." },
      { title: "Collecting documentation:", process: "Send your compliance paperwork to your global specialist via email, portal, or mobile."},
      { title: "Ongoing monitoring:", process: "We track, update, and audit your compliance files, sending reminders for renewals and deadlines."},
      { title: "Audit preparation:", process: "We organize and prepare your records for any DOT or FMCSA audit, so you’re always inspection-ready."},
      { title: "Ongoing support:",  process: "Our team is always available to assist you with any questions or concerns."},
      { title: "Flexible agreements:", process: "Month-to-month service — no restrictive contracts, just reliable compliance support." }
    ],
    benefit_title: "Our Freight Rate Negotitation",
    benefit_image: benefit5,
    benefits: [
      { heading: "Owner-operators:", text: "Earn more per mile and avoid underpaid loads."},
      { heading: "Small fleets:", text: "Keep every truck loaded with profitable, well-negotiated freight."},
      { heading: "Growing carriers:", text: "Scale confidently with expert support and higher average rates."},
      { heading: "Trucking companies:", text: "We provide end-to-end DOT safety and compliance support, ensuring you meet all regulatory requirements."}
    ],
  },
  { title: "Company Formation Services", slug: "company-formation", image: Company_Img,
    content: "Laying the foundation for a trucking company is a huge undertaking as much as it is a tremendous challenge. But not when you’re backed by reliable helpers like Global Dispatch. We will provide you with the ultimate spectrum of services and details required for a company formation — we’ve been there and done that. With us, your company will become a new kid on the block in no time. Fast, affordable company formation for trucking businesses.",
    points: ["Fast, affordable company formation for trucking businesses", "Delaware, Wyoming, and nationwide expertise", "Personal support for all company formation documents and registrations"],
    buttonLabel: "Get a Free Setup" ,
    Highlight_title: "Start Your Trucking Business",
    paragraph1: "Launching a successful trucking company starts with the right foundation. Global Dispatch provides expert company formation services designed specifically for owner-operators, fleets, and entrepreneurs in the transportation industry. We handle every step of the process, from company formation to trailer registration, so you can focus on hauling, not paperwork.",
    paragraph2: "We handle every single detail when it comes to company formation — from filing your LLC or corporation to registering your vehicles and trailers, so you can get on the road faster and stay compliant from day one. We offer a wide range of services, including: company formation, trailer registration, apportioned registration, heavy vehicle tax, and compliance requirements.",
    Highlight_Img: service6,
    features_title: " for Company Formation?",
    features: [
      { heading: "Industry-specific expertise:", text: "We understand the unique needs of trucking businesses, especially regarding a new company formation, including apportioned registration, heavy vehicle tax, and compliance requirements."},
      { heading: "Delaware & Wyoming specialists:", text: "Get guidance for Delaware company formation, Wyoming company formation, and other popular states for limited company formation."},
      { heading: "All-inclusive support:", text: "From company formation documents to trailer registration, we handle every step — even if you’re new to the industry."},
      { heading: "Transparent pricing:", text: "Affordable, flat-fee service with no hidden costs — ideal for those seeking cheap company formation without sacrificing quality."},
      { heading: "Month-to-month flexibility:", text: "No long-term contracts; pay only for what you need, when you need it. We offer month-to-month services, allowing you to adjust your needs as your business grows."}
    ],
    includes_title: "What Our Company Formation Services Include:",
    includes: [
      { heading: "Filing out documentation", description: "Filing of Certificate of Incorporation or LLC company formation documents." },
      { heading: "Handling all registration processes", description: "EIN application and business tax registration."},
      { heading: "Guidance", description: "Guidance on heavy highway vehicle use tax (HVUT) and other trucking-specific filings." },
      { heading: "All-embracing assistance", description: "Assistance with insurance, MC permit, and W9 setup." }
    ],
    step_heading: "How Our Company Formation",
    stepsData: [
      { title: "Consultation:", process: "You discuss your business goals and preferred state (Delaware, Wyoming, or others) with our specialists."},
      { title: "Document preparation:", process: "We then prepare and file all necessary company formation documents and applications."},
      { title: "Registration & compliance:", process: "Now, we handle vehicle/trailer registration, apportioned registration, and tax setup."},
      { title: "Ongoing support:", process: "You receive compliance reminders, document storage, and access to our full suite of business services."},
      { title: "Flexible agreements:", process: "Month-to-month service — no restrictive contracts, just reliable compliance support."},
      { title: "Factoring & payment:", process: "We offer flexible factoring options to improve your cash flow and ensure timely payments."}
    ],
    benefit_title: "Our Company Formation",
    benefit_image: benefit6,
    benefits: [
      { heading: "Owner-operators:", text: "Start your business right, with all filings and registrations handled for you."},
      { heading: "Small fleets:", text: "get every vehicle and driver registered, compliant, and ready to operate."},
      { heading: "Entrepreneurs:", text: "launch a new company with confidence and industry-specific support."},
      { heading: "Expanding carriers:", text: "Scale confidently with seamless, professional document management."}
    ],
  },
  { title: "Trucking Documents & Management Services", slug: "trucking-documents-management", image: Management_Img,
    content: "Entrust your trucking paperwork to professionals, tending to your owner-operatorship duties instead! We at Global Dispatch know how to do quality and efficient management of a driver’s documentation, sparing you of the irritating documentation issues and giving you the space and time to focus on what you came into the industry for.",
    points: ["Comprehensive paperwork support for owner-operators and fleets", "No long-term contracts or hidden fees", "Personal documentation expert with 24/7 support"],
    buttonLabel: "Get a Free Setup" ,
    Highlight_title: "Take Control of Your Trucking Documents with",
    paragraph1: "Moving freight is only half the job — managing vital paperwork is the other. Global Dispatch provides a dedicated solution for organizing, delivering, and managing all your trucking documents, so you never miss a deadline, lose a file, or face compliance headaches.",
    paragraph2: "We handle everything from insurance and registration to trip sheets, bills of lading, customs forms, and accident reports, ensuring your operation runs smoothly and you’re always prepared for audits or inspections.",
    Highlight_Img: service1,
    features_title: "for Trucking Documents & Management?",
    features: [
      { heading: "Comprehensive coverage:", text: "we manage every document your business needs, including insurance, registration, IFTA, ELD instructions, logs, and hazmat permits."},
      { heading: "Prompt document delivery:", text: "all files are reviewed and sent to brokers, shippers, and partners without delay, ensuring you get paid on time and stay compliant."},
      { heading: "Secure storage & easy access:", text: "your paperwork is safely stored and instantly retrievable for audits, payments, or business needs."},
      { heading: "Compliance monitoring:", text: "the regular checks ensure that your paperwork meets DOT, FMCSA, IRS, and industry standards."},
      { heading: "Personalized approach:", text: "you will work with a dedicated documentation expert who knows your business inside and out."}
    ],
    includes_title: "What Our Trucking Documents & Management Services Include",
    includes: [
      { heading: "Handling all paperwork", description: "Preparation, review, and secure delivery of all business-critical paperwork: insurance certificates, authority documents, registration, annual inspections, lease agreements, IFTA, ELD instructions, backup logs, hazmat permits, and more."},
      { heading: "Compliance", description: "Regular compliance checks and document audits to avoid costly mistakes or penalties."},
      { heading: "Real-time tracking", description: "Real-time status updates on outstanding or completed paperwork."},
      { heading: "Customized approach", description: "Custom solutions for owner-operators, fleets, and growing carriers."}
    ],
    step_heading: "How Our Trucking Documents & Management",
    stepsData: [
      { title: " Quick onboarding:", process: "sign a simple agreement and provide your business details." },
      { title: "Collecting documents:", process: "send paperwork to your Global Dispatch specialist via email, portal, or mobile."},
      { title: "Review & delivery:", process: "we check for accuracy, complete any missing details, and deliver documents to all necessary parties."},
      { title: "Ongoing management:", process: "we file, track, and audit your paperwork, keeping you organized and compliant." },
      { title: "Secure storage:", process: "your paperwork is safely stored and instantly retrievable for audits, payments, or business needs."},
      { title: "Ongoing support:", process: "our team is always available to assist you with any questions or concerns."}
    ],
    benefit_title: "Our Trucking Documents & Management",
    benefit_image: benefit1,
    benefits: [
      { heading: "Owner-operators:", text: "Save time, avoid payment delays, and keep your business audit-ready."},
      { heading: "Small fleets:", text: "Ensure every driver and load is covered with complete, organized paperwork."},
      { heading: "Expanding carriers:", text: "Scale confidently with seamless, professional document management."}
    ],
  },
  { title: "Trucking Invoice Service", slug: "trucking-invoice", image: Invoice_Img,
    content: "Owner-operators have a grand mission to complete, which is goods transportation. The thing is, this mission cannot be realized without paperwork like invoice documentation, which most drivers try to shun away for its complexity — fair enough. Global Dispatch is here to help! Fast, accurate billing for fleets and owner-operators. Customizable trucking invoice templates and hands-off process. Integrated support for invoice factoring and cash flow solutions. ",
    points: ["Fast, accurate billing for fleets and owner-operators", "Customizable trucking invoice templates and hands-off process", "Integrated support for invoice factoring and cash flow solutions"],
    buttonLabel: "Get a Free Setup" ,
    Highlight_title: "Get Paid Faster with",
    paragraph1: "Billing shouldn’t slow your business down. With Global Dispatch, you get a dedicated team managing every aspect of your trucking invoices — from creating professional, compliant bills to delivering them promptly to brokers and shippers for payment. We handle all the paperwork so you can focus on the road and get paid faster. No dull paperwork — only devoted assistance from our perfectionist specialists. Get paid faster, avoid payment delays, and keep your business audit-ready.",
    paragraph2: "We handle the follow-up and offer integration with trusted invoice factoring partners, so you get paid quickly and can focus on the road. No dull paperwork — only devoted assistance from our perfectionist specialists. Get paid faster, avoid payment delays, and keep your business audit-ready.",
    Highlight_Img: service8,
    features_title: "for Trucking Invoice?",
    features: [
      { heading: "Professional invoicing:", text: "we use industry-standard trucking invoice templates to ensure every bill is clear, complete, and compliant."},
      { heading: "Hands-off process: ", text: "our team manages all billing, delivery, and follow-up, so you don’t waste time on paperwork.",},
      { heading: "Custom solutions:", text: "flexible invoicing schedules and formats to match your clients’ needs — including owner operator trucking invoice options.."},
      { heading: "Prompt payment support:", text: "we collaborate with top trucking invoice factoring companies to help you access cash immediately, not weeks later." },
      { heading: "Ongoing management:", text: "We manage every document your business needs, including insurance, registration, IFTA, ELD instructions, logs, and hazmat permits. " },
    ],
    includes_title: "What Our Trucking Invoice Services Include",
    includes: [
      { heading: "Customized approach", description: "Creation and delivery of professional, accurate invoices using customizable templates" },
      { heading: "Security",  description: "Secure submission of invoices to brokers, shippers, and factoring companies" },
      { heading: "Real-time tracking", description: "Real-time tracking of invoice status and payment reminders" },
      { heading: "Tax management", description: "Tax planning and reporting integration" }
    ],
    step_heading: "How Our Trucking Invoice",
    stepsData: [
      { title: "Easy onboarding:", process: "Sign a simple agreement and provide your business details and driver information."},
      { title: "Invoice creation:", process: "Now, we generate invoices using your data and a trucking freight invoice template tailored to your operation."},
      { title: "Delivery & tracking:", process: "the invoices are sent to all required parties, with real-time status updates and reminders."},
      { title: "Factoring & payment:", process: "the invoices are sent to all required parties, with real-time status updates and reminders."},
      { title: "Ongoing support:", process: "Our team is always available to assist you with any questions or concerns."},
      { title: "Flexible agreements:", process: "Month-to-month service — no restrictive contracts, just reliable compliance support."}
    ],
    benefit_title: "Our Trucking Invoice",
    benefit_image: benefit8,
    benefits: [
      { heading: "Owner-operators:", text: "Save time, reduce errors, and get paid faster with professional billing."},
      { heading: "Small fleets:", text: "Centralize and automate your invoicing for every load and driver."},
      { heading: "Growing carriers:", text: "Scale confidently with reliable, compliant invoice management."},
      { heading: "Entrepreneurs:", text: "Launch a new company with confidence and industry-specific support."}
    ],
  },
  { title: "Trucking Accounting", slug: "trucking-accounting", image: TruckAccounting_Img,
    content: "Your mission to drive and transport. Ours is to get you all set for this process. Given that accounting is a crucial part of the trucking business, we give special attention to it when servicing owner-operators. As you spend days on the road, you make each day count, while we do all the counting for you! We offer a wide range of services to help you with your accounting needs. ",
    points: ["Expert trucking accounting tailored to your business", "Transparent pricing, no long-term contracts", "Dedicated accountant with 24/7 support"],
    buttonLabel: "Get a Free Setup",
    Highlight_title: "Simplify Your Trucking Finances with ",
    paragraph1: "Managing accounting for trucking companies is complex and time-consuming. From tracking expenses and payroll to handling IFTA reporting and tax compliance, trucking bookkeeping requires specialized knowledge and attention to detail. But with Global Dispatch, we handle all these tasks for you, so you can focus on driving your business forward.",
    paragraph2: "Global Dispatch offers professional trucking accounting services designed to streamline your financial operations, reduce errors, and maximize profitability, so you can focus on driving your business forward. We provide a wide range of services to help you with your accounting needs, including: accounting, payroll, IFTA reporting, tax compliance, and more.",
    Highlight_Img: service9,
    features_title: "for Trucking Accounting?",
    features: [
      { heading: "Industry-specific expertise:", text: "our accountants specialize in transportation accounting services, understanding trucking industry nuances."},
      { heading: "IFTA & tax compliance:", text: "avoid costly penalties with precise fuel tax reporting and IRS-compliant tax preparation."},
      { heading: "Payroll & driver pay:", text: "streamlined payroll services tailored for truck drivers and owner-operators."},
      { heading: "Technology integration:", text: "sync your ELDs, fuel cards, and factoring data for seamless financial management."},
      { heading: "Flexible, transparent pricing:", text: "pay only for the services you need, with no long-term contracts."}
    ],
    includes_title: "What Our Trucking Accounting Services Include",
    includes: [
      { heading: "Bookkeeping", description: "Accurate tracking of income, expenses, and reconciliation of accounts."},
      { heading: "IFTA Reporting", description: "Detailed multi-state fuel tax calculations and quarterly filings."},
      { heading: "Payroll processing", description: "Efficient payroll and 1099 management for drivers and staff."},
      { heading: "Tax preparation", description: "Year-round tax planning, filing, and audit support."}
    ],
    step_heading: "How Our Trucking Accounting",
    stepsData: [
      { title: " Sync your data with our platform:", process: "link your ELDs, fuel cards, bank accounts, and factoring platforms securely."},
      { title: "Wait for expert accounting from us:", process: "our CPAs and bookkeepers categorize transactions, monitor compliance, and optimize deductions."},
      { title: "Receive reports:", process: "get clear monthly financial statements and actionable insights tailored to trucking."},
      { title: "You stay tax-compliant:", process: "we prepare and file all necessary tax documents, including IFTA returns and payroll taxes."},
      { title: "Ongoing support:", process: "our team is always available to assist you with any questions or concerns."},
      { title: "Flexible agreements:", process: "Month-to-month service — no restrictive contracts, just reliable compliance support."}
    ],
    benefit_title: "Our Trucking Accounting",
    benefit_image: benefit9,
    benefits: [
      { heading: "Owner-operators:", text: "save time and avoid costly tax mistakes."},
      { heading: "Small fleets:", text: "scale your operations with expert financial management."},
      { heading: "New carriers:", text: "build a strong financial foundation from day one."},
      { heading: "Trucking companies:", text: "focus on driving your business forward and get paid on time."}
    ],
  },
  { title: "Freight Services", slug: "freight-services", image: Freight_Img,
    content: "Partnering with a trucking dispatcher offers several advantages, especially for commercial drivers looking to optimize their operations.",
    points: ["No forced dispatch and hidden payments", "Personal dispatcher with 24 / 7 support", "From 7% of commission"],
    buttonLabel: "Get a Free Setup",
    Highlight_title: "Streamline Your Freight Operations with",
    paragraph1: "Moving freight is only half the job — managing vital paperwork is the other. Global Dispatch provides a dedicated solution for organizing, delivering, and managing all your trucking documents, so you never miss a deadline, lose a file, or face compliance headaches.",
    paragraph2: "We handle everything from insurance and registration to trip sheets, bills of lading, customs forms, and accident reports, ensuring your operation runs smoothly and you’re always prepared for audits or inspections.",
    Highlight_Img: service5,
    features_title: "for Freight Dispatch?",
    features: [
      { heading: "Expert negotiators:", text: "Our team knows the market and uses real-time analytics to secure the highest possible rates for every load. We handle the entire negotiation process, ensuring you get the best rates and terms for your loads."},
      { heading: "Comprehensive freight negotiation:", text: "We handle all discussions, from negotiating shipping rates to detention pay, layovers, and accessorials — ensuring you’re paid fairly for every job."},
      { heading: "Hands-off process:", text: "You drive, we negotiate. Focus on hauling while we handle the calls, emails, and paperwork. Our team manages the entire negotiation process, allowing you to concentrate on what you do best — operating your truck."},
      { heading: "Personalized service:", text: "We learn your preferred lanes, equipment, and business goals to negotiate rates and terms that fit your operation."},
      { heading: "Transparent pricing:", text: "pay only a percentage of your gross revenue (5–10%) — no monthly fees or hidden costs. We believe in clear, upfront pricing with no hidden fees. Our performance-based model ensures you only pay for the results we deliver." }
    ],
    includes_title: "What Our Freight Dispatch Services Include:",
    includes: [
      { heading: "Real-time assistance", description: "Real-time market research and benchmarking for every load" },
      { heading: "Direct negotiation", description: "Direct negotiation with brokers and shippers for top rates and favorable terms."},
      { heading: "Non-stop communication with you", description: "Ongoing communication and reporting so you know your numbers and results." },
      { heading: "Integration with important services", description: "Seamless integration with dispatch, billing, and back-office services." }
    ],
    step_heading: "How Our Freight Dispatch",
    stepsData: [
      { title: "Easy onboarding:", process: "Sign a simple agreement and provide your business details and driver information." },
      { title: "Collecting documentation:", process: "Send your compliance paperwork to your Global specialist via email, portal, or mobile."},
      { title: "Ongoing monitoring:", process: "We track, update, and audit your compliance files, sending reminders for renewals and deadlines."},
      { title: "Audit preparation:", process: "We organize and prepare your records for any DOT or FMCSA audit, so you’re always inspection-ready."},
      { title: "Ongoing support:",  process: "Our team is always available to assist you with any questions or concerns."},
      { title: "Flexible agreements:", process: "Month-to-month service — no restrictive contracts, just reliable compliance support." }
    ],
    benefit_title: "Our Freight Dispatch",
    benefit_image: benefit5,
    benefits: [
      { heading: "Owner-operators:", text: "Earn more per mile and avoid underpaid loads."},
      { heading: "Small fleets:", text: "Keep every truck loaded with profitable, well-negotiated freight."},
      { heading: "Growing carriers:", text: "Scale confidently with expert support and higher average rates."}
    ],
  },
  { title: "Dispatching - Trucking Services", slug: "dispatching-services", image: promo_Img,
    content: "Trusted Truck Dispatch Services for Owner-Operators & Carriers – 24/7 Load Management, Transparent Pricing & Compliance Assurance. Partnering with a trucking dispatcher offers several advantages, especially for commercial drivers looking to optimize their operations. With our dispatching services, you can focus on what you do best while we handle the logistical details, so you can focus on your core business and deliver exceptional service to your clients. ",
    points: ["No forced dispatch and hidden payments", "Personal dispatcher with 24 / 7 support", "From 3% of commission"],
    buttonLabel: "Get a Free Setup",
    Highlight_title: "Partner Your Business Needs with",
    paragraph1: "At Global Dispatch, we redefine truck dispatching by combining real-time load optimization with personalized operational support for owner-operators and carriers. Unlike traditional dispatchers who treat clients as account numbers, our licensed professionals serve as extensions of your team. With 10+ years of industry expertise, we can secure high-paying freight while ensuring strict FMCSA compliance. ",
    paragraph2: "Our month-to-month service model eliminates rigid contracts, giving you the freedom to scale operations without hidden fees or forced dispatch mandates. With direct access to your assigned dispatcher via phone, email, or SMS, we maintain the responsiveness your business demands – whether you’re navigating I-80 in a snowstorm or negotiating detention pay at a warehouse.",
    Highlight_Img: service8,
    features_title: "for Dispatching Services?",
    features: [
      { heading: "Real-time load optimization:", text: "we optimize your loads to maximize your pay and minimize your costs."},
      { heading: "Personalized operational support:", text: "we provide 24/7 support to ensure you focus on what you do best."},
      { heading: "Comprehensive DOT compliance support:", text: "we handle FMCSA and DOT safety compliance, including driver files, ELD logs, and drug/alcohol testing."},
      { heading: "Secure storage & easy access:", text: "your paperwork is safely stored and instantly retrievable for audits, payments, or business needs."},
      { heading: "Compliance monitoring:", text: "the regular checks ensure that your paperwork meets DOT, FMCSA, IRS, and industry standards."}
    ],
    includes_title: "What Our Dispatching-Trucking Services Include?",
    includes: [
      { heading: "24/7 Load Monitoring:", description: "Our team scours premium load boards and broker networks to secure freight with the highest per-mile rates for your equipment type and lane preferences."},
      { heading: "Rate Negotiation Guarantee:", description: "We advocate for your interests, securing favorable rates through broker negotiations and direct negotiation with shippers and brokers."},
      { heading: "AI-Driven Route Optimization: ", description: "Minimize empty miles using dynamic routing tools for traffic, weather, and delivery windows, ensuring maximum revenue per gallon."},
      { heading: "Detention/Lumper Fee Recovery:", description: "Automated tracking systems ensure you’re compensated for every hour delayed at shipper facilities – no more unpaid waiting times." },
    ],
    step_heading: "How Our Dispatching-Trucking",
    stepsData: [
      { title: "Quick onboarding:", process: "sign a simple agreement and provide your business details."},
      { title: "Collecting documents:", process: "send paperwork to your Global Dispatch specialist via email, portal, or mobile." },
      { title: "Review & delivery:", process: "we check for accuracy, complete any missing details, and deliver documents to all necessary parties.",},
      { title: "Ongoing management:", process: "we file, track, and audit your paperwork, keeping you organized and compliant."},
      { title: "Secure storage:", process: "your paperwork is safely stored and instantly retrievable for audits, payments, or business needs."},
      { title: "Ongoing management:", process: "we file, track, and audit your paperwork, keeping you organized and compliant."},
    ],
    benefit_title: " Our Dispatching-Trucking",
    benefit_image: benefit1,
    benefits: [
      { heading: "Owner-operators:", text: "Save time, avoid payment delays, and keep your business audit-ready."},
      { heading: "Small fleets:", text: "Ensure every driver and load is covered with complete, organized paperwork."},
      { heading: "Expanding carriers:", text: "Scale confidently with seamless, professional document management."},
      { heading: "Entrepreneurs:", text: "launch a new company with confidence and industry-specific support."}

    ],
  },
  { title: "IFTA Reporting Services", slug: "ifta-reporting", image: ifta_img,
    content: "You drive. We do all the critical reporting for you. IFTA reporting is a huge part of the trucking business and staying compliant with it as well as making regular reports are the cornerstones of the legal part of your work. But with Global Dispatch, you don’t need to do all this dirty work — we got you covered. We’ll handle all your IFTA reporting for you, so you can focus on what you do best.",
    points: ["Hassle-free IFTA reporting for the US and Canada", "No long-term contracts or hidden fees", "Personal IFTA specialist with full compliance support"],
    buttonLabel: "Get a Free Setup",
    Highlight_title: "Simplify Your IFTA Reporting with ",
    paragraph1: "IFTA reporting is essential for trucking businesses operating across state or provincial lines, but it can be a major administrative headache. Global Dispatch offers a hands-off, expert-driven solution for IFTA trucking compliance. IFTA reporting is a complex process that requires a lot of paperwork and time. With Global Dispatch, we handle all the paperwork for you, so you don’t have to worry about it.",
    paragraph2: "With us, you never miss a deadline, overpay on taxes, or risk costly penalties. Our team manages every step, from data collection to quarterly filings, letting you focus on driving and growing your business. We offer a range of services to help you stay compliant and focused on what matters most: driving and growing your business.",
    Highlight_Img : service6,
    features_title: "for IFTA Reporting?",
    features: [
      { heading: "Comprehensive coverage:", text: "we handle IFTA reporting for all 48 U.S. states and Canadian provinces — no matter where you operate."},
      { heading: "Accurate calculations:", text: "our team compiles your mileage and fuel data, applies the correct rates, and ensures every report is error-free."},
      { heading: "Quarterly filing:", text: "we submit your IFTA fuel tax reports on time — by the end of April, July, October, and January, so you stay compliant and avoid penalties."},
      { heading: "Penalty protection:", text: "avoid fines and interest charges with precise, timely filings and proactive compliance checks."},
      { heading: "Personalized support:", text: "work with a dedicated IFTA specialist who answers your questions and guides you through every requirement."}
    ],
    includes_title: "What Our IFTA Trucking Service Includes?",
    includes: [
      { heading: "Complete preparation", description: "Full preparation and filing of IFTA quarterly fuel tax reports for the U.S. and Canada"},
      { heading: "Collection of documentation", description: "Collection and verification of mileage, fuel purchases, and jurisdiction data"},
      { heading: "Calculation", description: "Calculation of tax liabilities and credits for each state/province"},
      { heading: "Reminders and help with IFTA taxes", description: "Reminders for deadlines and assistance with IFTA taxes for truckers"}
    ],
    step_heading: "How Our Dispatching-Trucking",
    stepsData: [
      { title: "Quick onboarding:", process: "sign a simple agreement and provide your business details."},
      { title: "Collecting documents:", process: "send paperwork to your Global Dispatch specialist via email, portal, or mobile." },
      { title: "Review & delivery:", process: "we check for accuracy, complete any missing details, and deliver documents to all necessary parties.",},
      { title: "Ongoing management:", process: "we file, track, and audit your paperwork, keeping you organized and compliant."},
      { title: "Secure storage:", process: "your paperwork is safely stored and instantly retrievable for audits, payments, or business needs."},
      { title: "Ongoing management:", process: "we file, track, and audit your paperwork, keeping you organized and compliant."},
    ],
    benefit_title: " Our Dispatching-Trucking",
    benefit_image: benefit3,
    benefits: [
      { heading: "Owner-operators:", text: "Save time, avoid payment delays, and keep your business audit-ready."},
      { heading: "Small fleets:", text: "Ensure every driver and load is covered with complete, organized paperwork."},
      { heading: "Expanding carriers:", text: "Scale confidently with seamless, professional document management."},
      { heading: "Entrepreneurs:", text: "launch a new company with confidence and industry-specific support."}

    ],
  }
];

export default services;