// import {
//     MapPin,
//     Mail,
//     Phone,
//     ChevronRight,
//     Star
// } from "lucide-react";

// import india from "/navbar/footer-8.png";
// import gate from "/navbar/footer-1.png";
// import char from "/navbar/footer-4.png";
// import wat from "/navbar/footer-5.png";
// import statue from "/navbar/footer-2.png";
// import nature from "/navbar/footer-3.png";

// import usa from "/navbar/footer-11.png";
// import uk from "/navbar/footer-10.png";
// import canada from "/navbar/footer-9.png";

// import facebook from "/logo/facebook.png";
// import instagram from "/logo/instagram.png";4
// import linkedin from "/logo/linkedin.png";
// import twitter from "/logo/twitter.png";
// import whatsapp from "/logo/whatsapp.png";

// function Footer() {
//     const websiteServices = [
//         { name: "Wordpress Website", href: "/services/wordpress" },
//         { name: "Shopify Website", href: "/services/shopify" },
//         { name: "Business Website", href: "/services/business" },
//         { name: "Web Application", href: "/services/web-application" },
//         { name: "Website Redesigning", href: "/services/web-redesigning" }
//     ];

//     // NEW bucket to mirror the mockup
//     const mobileAppServices = [
//         { name: "iOS App Development", href: "/services/ios-app-development" },
//         { name: "Android App Development", href: "/services/android-app-development" },
//         { name: "Flutter App Development", href: "/services/flutter-app-development" },
//         { name: "Web Application", href: "/services/web-application" },
//         { name: "Website Redesigning", href: "/services/web-redesigning" }
//     ];

//     const marketingServices = [
//         { name: "On / Off Page SEO", href: "/marketing/on-off-page-seo" },
//         { name: "Google Ads Management", href: "/marketing/google-ads-management" },
//         { name: "E-commerce Management", href: "/marketing/e-commerce-management" },
//         { name: "Influencer Marketing", href: "/marketing/influencer-marketing" },
//         { name: "Affiliate Marketing", href: "/marketing/affiliate-marketing" }
//     ];

//     const creativeServices = [
//         { name: "Brand Theme & Strategy", href: "/creative/brand-theme-strategy" },
//         { name: "Website Copywriting", href: "/creative/website-copywriting-services" },
//         { name: "Logo Design", href: "/creative/logo-design-company" },
//         { name: "Flyer & Poster Designing", href: "/creative/poster-designing-company" },
//         { name: "Blogs & Articles", href: "/creative/blogs&article" }
//     ];

//     // INDIA grid — expanded to 6 cities like the screenshot
//     const indiaOffices = [
//         {
//             city: "Noida",
//             image: india,
//             address: ["H-150, Sector 63,", "Noida, Uttar Pradesh 201301"]
//         },
//         {
//             city: "New Delhi",
//             image: gate,
//             address: ["2-A/3, Stirring Minds, Asaf Ali Road,", "New Delhi, DL - 110002"]
//         },
//         {
//             city: "Mumbai",
//             image: char,
//             address: ["202, Plot No. 175, Kagalwala House,", "Santacruz (E), Mumbai, MH - 400098"]
//         },
//         {
//             city: "Hyderabad",
//             image: wat,
//             address: ["18, Level 1, Midtown Building, Dwarakapuri,", "Banjara Hills, Hyderabad, TG - 500034"]
//         },
//         {
//             city: "Gorakhpur",
//             image: statue,
//             address: ["181, Ashirwad Complex, Basantpur,", "Ghantaghar, Gorakhpur, U.P - 273158"]
//         },
//         {
//             city: "Bengaluru",
//             image: nature,
//             address: ["19/5, 5th Cross, RBI Layout,", "Outer Ring Rd, Bengaluru, KA - 560076"]
//         }
//     ];

//     // GLOBAL grid (kept your international examples)
//     const globalOffices = [
//         { city: "USA", image: usa, address: ["200, Continental Drive", "Newark, DE - 19713"] },
//         { city: "UK", image: uk, address: ["Park House, Regus", "Birmingham - B45 9AH"] },
//         { city: "Canada", image: canada, address: ["895, Don Mills Road", "Toronto - ON M3C 1W3"] }
//     ];

//     const footerLinks = [
//         { name: "About Us", href: "https://probeyservices.com/who-we-are/" },
//         { name: "Blog", href: "https://probeyservices.com/blog/" },
//         { name: "Careers", href: "https://probeyservices.com/careers/" },
//         { name: "Privacy policy", href: "https://probeyservices.com/privacy-policy/" },
//         { name: "Cookies policy", href: "https://probeyservices.com/privacy-policy/" },
//         { name: "Refund policy", href: "https://probeyservices.com/privacy-policy/" },
//         { name: "Old site", href: "https://probeyservices.com/" },
//         { name: "Terms & Conditions", href: "https://probeyservices.com/terms-and-conditions/" }
//     ];

//     const socialIcons = [
//         { img: facebook, href: "https://facebook.com/ProbeyServices", alt: "Facebook" },
//         { img: instagram, href: "https://instagram.com/ProbeyServices", alt: "Instagram" },
//         { img: linkedin, href: "https://www.linkedin.com/company/probeyservices/mycompany/", alt: "LinkedIn" },
//         { img: twitter, href: "https://twitter.com/probeyservices", alt: "Twitter" },
//         { img: whatsapp, href: "https://wa.me/919773901990", alt: "WhatsApp" }
//     ];

//     return (
//         <footer className="w-full mx-auto bg-linear-to-r from-gray-800 via-black to-gray-900 text-white py-16 px-6 md:px-12 shadow-2xl">
//             <div className="max-w-7xl mx-auto px-4 md:px-10 mt-8">
//                 <div className="flex flex-col gap-6 lg:flex-row items-center">
//                     {/* Your existing content */}
//                     <div className="w-full">
//                         <h2 className="text-5xl font-semibold mb-4 text-center lg:text-left lg:w-1/2 text-gray-500">Excited?</h2>
//                         <h3 className="text-7xl font-bold mb-4 hover:text-blue-900 cursor-pointer">Let’s Work Together!</h3>
//                         <p className="text-lg text-center lg:text-left lg:w-1/2 text-gray-500">
//                             Our success in collaborating with clients is determined by effective communication, mutual understanding, and a shared commitment to achieving goals.
//                         </p>
//                     </div>
//                 </div>
//             </div>

//             {/* Top: Logo + Services */}
//             <div className="max-w-7xl mx-auto px-4 md:px-10 mt-8">
//                 <div className="flex flex-col lg:flex-row gap-10">
//                     {/* Brand + contact */}
//                     <div className="min-w-60">
//                         <a href="/" className="inline-block">
//                             <img
//                                 src="/logo/white-logo.webp"
//                                 alt="Probey Logo"
//                                 className="w-16 h-16 object-contain"
//                             />
//                         </a>

//                         <div className="mt-4 text-sm space-y-2">
//                             <div className="flex items-start gap-2">
//                                 <MapPin size={16} className="mt-0.5" />
//                                 <a
//                                     href="https://g.co/kgs/WBUqk7A"
//                                     target="_blank"
//                                     rel="noreferrer"
//                                     className="hover:underline"
//                                 >
//                                     10828 Fruitland Dr Studio City, CA 91604
//                                 </a>
//                             </div>
//                             <div className="flex items-center gap-2">
//                                 <Phone size={16} />
//                                 <a href="tel:+14245335520" className="hover:underline">
//                                     +1 (424) 533-5520
//                                 </a>
//                             </div>
//                             <div className="flex items-center gap-2">
//                                 <Mail size={16} />
//                                 <a href="mailto:info@mfotermi.com" className="hover:underline">
//                                     info@mfotermi.com
//                                 </a>
//                             </div>

//                             {/* socials */}
//                             <div className="flex gap-3 pt-2">
//                                 {socialIcons.map((icon, i) => (
//                                     <a
//                                         key={i}
//                                         href={icon.href}
//                                         target="_blank"
//                                         rel="noreferrer"
//                                         className="inline-flex"
//                                         aria-label={icon.alt}
//                                     >
//                                         <img src={icon.img} alt={icon.alt} className="h-5 w-5 object-contain" />
//                                     </a>
//                                 ))}
//                             </div>
//                         </div>
//                     </div>

//                     {/* Services buckets with subtle left borders like the mockup */}
//                     <div dir="rll" className="grid grid-cols-2 sm:grid-cols-4 gap-2 flex-1">
//                         <div className="sm:pl-4 sm:border-l sm:border-gray-200 ">
//                             <ServiceList title="WEBSITE" items={websiteServices} />
//                         </div>
//                         <div className="sm:pl-4 sm:border-l sm:border-gray-200">
//                             <ServiceList title="MOBILE APP" items={mobileAppServices} />
//                         </div>
//                         <div className="sm:pl-4 sm:border-l sm:border-gray-200">
//                             <ServiceList title="MARKETING" items={marketingServices} />
//                         </div>
//                         <div className="sm:pl-4 sm:border-l sm:border-gray-200">
//                             <ServiceList title="CREATIVE" items={creativeServices} />
//                         </div>
//                     </div>
//                 </div>
//             </div>

//             {/* Review badges row */}
//             <div className="max-w-9xl mx-auto px-4 md:px-10 mt-8">
//                 <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//                     <ReviewBadge
//                         logo="/logo/logo-1.png"
//                         label="DESIGNRUSH"
//                         rating={5}
//                         text="100+ reviews"
//                     />
//                     <ReviewBadge
//                         logo="/logo/logo-2.png"
//                         label="sortlist"
//                         rating={5}
//                         text="100+ reviews"
//                     />
//                     <ReviewBadge
//                         logo="/logo/logo-3.png"
//                         label="GoodFirms"
//                         rating={5}
//                         text="100+ reviews"
//                     />
//                 </div>
//             </div>

//             {/* INDIA offices */}
//             <div className="max-w-7xl mx-auto px-4 md:px-10 mt-10">
//                 <Divider />
//                 <h4 className="text-center text-xl sm:text-2xl font-bold tracking-wide uppercase mt-6">
//                     Reach Us Nationwide
//                 </h4>
//                 <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
//                     {indiaOffices.map((office, i) => (
//                         <div key={i} className={i ? "xl:border-l xl:border-gray-200 xl:pl-4" : ""}>
//                             <LocationCard office={office} />
//                         </div>
//                     ))}
//                 </div>
//             </div>

//             {/* GLOBAL offices */}
//             <div className="max-w-7xl mx-auto px-4 md:px-10 mt-10">
//                 <Divider />
//                 <h4 className="text-center text-xl sm:text-2xl font-bold tracking-wide uppercase mt-6">
//                     Global Presence, One Commitment
//                 </h4>
//                 <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
//                     {globalOffices.map((office, i) => (
//                         <div key={i} className={i ? "md:border-l md:border-gray-200 md:pl-4" : ""}>
//                             <LocationCard office={office} />
//                         </div>
//                     ))}
//                 </div>
//             </div>

//             {/* Bottom bar */}
//             <div className="max-w-7xl mx-auto px-4 md:px-10 mt-10">
//                 <Divider />
//                 <div className="flex flex-col lg:flex-row items-center justify-between gap-5 py-5 text-xs">
//                     <div className="text-gray-600">
//                         © Probey Services 2025 | CIN U74999UP2019PTC124494
//                     </div>

//                     <nav className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-blue-600">
//                         {footerLinks.map((l, i) => (
//                             <a
//                                 key={i}
//                                 href={l.href}
//                                 target="_blank"
//                                 rel="noreferrer"
//                                 className="hover:underline"
//                             >
//                                 {l.name}
//                             </a>
//                         ))}
//                     </nav>

//                     <div className="flex gap-3">
//                         {socialIcons.map((icon, i) => (
//                             <a
//                                 key={i}
//                                 href={icon.href}
//                                 target="_blank"
//                                 rel="noreferrer"
//                                 aria-label={icon.alt}
//                             >
//                                 <img src={icon.img} alt={icon.alt} className="h-6 w-6 object-contain" />
//                             </a>
//                         ))}
//                     </div>
//                 </div>
//             </div>
//         </footer>
//     );
// }

// function Divider() {
//     return <hr className="border-gray-200" />;
// }

// function ServiceList({ title, items }) {
//     return (
//         <div className="flex flex-col gap-3">
//             <h5 className="text-sm font-extrabold tracking-wide">{title}</h5>
//             <ul className="text-sm space-y-2">
//                 {items.map((item, i) => (
//                     <li key={i}>
//                         <a
//                             href={item.href}
//                             className="group inline-flex items-center gap-1 hover:text-blue-600 transition"
//                         >
//                             <ChevronRight size={14} />
//                             <span>{item.name}</span>
//                             <span className="ml-1 opacity-0 group-hover:opacity-100 transition">→</span>
//                         </a>
//                     </li>
//                 ))}
//             </ul>
//         </div>
//     );
// }

// function LocationCard({ office }) {
//     return (
//         <div className="flex flex-col gap-2">
//             <h6 className="text-base font-bold">{office.city}</h6>
//             <div className="flex items-start gap-3">
//                 <img src={office.image} alt={office.city} className="w-10 h-10 object-contain" />
//                 <ul className="text-sm leading-relaxed">
//                     {office.address.map((line, i) => (
//                         <li key={i}>{line}</li>
//                     ))}
//                 </ul>
//             </div>
//         </div>
//     );
// }

// function ReviewBadge({ logo, label, rating = 5, text = "" }) {
//     return (
//         <div className="rounded-lg p-3 bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/30 transition-all text-sm cursor-pointer">

//             {/* 100+ reviews text */}
//             <p className="text-xs sm:text-sm text-white ml-65">{text}</p>

//             <div className="">
//                 {/* Logo */}
//                 <img src={logo} alt={label} className="h-10 object-contain" />

//                 {/* Rating (5.0) */}

//                 {/* Stars below rating */}
//                 <div className="flex items-center gap-1 py-2">
//                     <div className="text-xl font-semibold text-yellow-500">5.0</div>
//                     {Array.from({ length: rating }).map((_, i) => (
//                         <Star key={i} size={16} className="fill-current text-yellow-500" />
//                     ))}
//                 </div>
//             </div>
//         </div>
//     );
// }

// export default Footer;

import {
    MapPin,
    Mail,
    Phone,
    ChevronRight,
    Star
} from "lucide-react";

import india from "/navbar/footer-8.png";
import gate from "/navbar/footer-1.png";
import char from "/navbar/footer-4.png";
import wat from "/navbar/footer-5.png";
import statue from "/navbar/footer-2.png";
import nature from "/navbar/footer-3.png";

import usa from "/navbar/footer-11.png";
import uk from "/navbar/footer-10.png";
import canada from "/navbar/footer-9.png";


function Footer() {

    /* ---------------- DATA (UNCHANGED) ---------------- */

    const websiteServices = [
        { name: "Wordpress Website", href: "/services/wordpress" },
        { name: "Shopify Website", href: "/services/shopify" },
        { name: "Business Website", href: "/services/business" },
        { name: "Web Application", href: "/services/web-application" },
        { name: "Website Redesigning", href: "/services/web-redesigning" }
    ];

    const mobileAppServices = [
        { name: "iOS App Development", href: "/services/ios-app-development" },
        { name: "Android App Development", href: "/services/android-app-development" },
        { name: "Flutter App Development", href: "/services/flutter-app-development" },
        { name: "Web Application", href: "/services/web-application" },
        { name: "Website Redesigning", href: "/services/web-redesigning" }
    ];

    const marketingServices = [
        { name: "On / Off Page SEO", href: "/marketing/on-off-page-seo" },
        { name: "Google Ads Management", href: "/marketing/google-ads-management" },
        { name: "E-commerce Management", href: "/marketing/e-commerce-management" },
        { name: "Influencer Marketing", href: "/marketing/influencer-marketing" },
        { name: "Affiliate Marketing", href: "/marketing/affiliate-marketing" }
    ];

    const creativeServices = [
        { name: "Brand Theme & Strategy", href: "/creative/brand-theme-strategy" },
        { name: "Website Copywriting", href: "/creative/website-copywriting-services" },
        { name: "Logo Design", href: "/creative/logo-design-company" },
        { name: "Flyer & Poster Designing", href: "/creative/poster-designing-company" },
        { name: "Blogs & Articles", href: "/creative/blogs&article" }
    ];

    const indiaOffices = [
        {
            city: "Noida",
            image: india,
            address: ["H-150, Sector 63,", "Noida, Uttar Pradesh 201301"]
        },
        {
            city: "New Delhi",
            image: gate,
            address: ["2-A/3, Stirring Minds, Asaf Ali Road,", "New Delhi, DL - 110002"]
        },
        {
            city: "Mumbai",
            image: char,
            address: ["202, Plot No. 175, Kagalwala House,", "Santacruz (E), Mumbai, MH - 400098"]
        },
        {
            city: "Hyderabad",
            image: wat,
            address: ["18, Level 1, Midtown Building, Dwarakapuri,", "Banjara Hills, Hyderabad, TG - 500034"]
        },
        {
            city: "Gorakhpur",
            image: statue,
            address: ["181, Ashirwad Complex, Basantpur,", "Ghantaghar, Gorakhpur, U.P - 273158"]
        },
        {
            city: "Bengaluru",
            image: nature,
            address: ["19/5, 5th Cross, RBI Layout,", "Outer Ring Rd, Bengaluru, KA - 560076"]
        }
    ];

    const globalOffices = [
        {
            city: "USA",
            image: usa,
            address: ["200, Continental Drive", "Newark, DE - 19713"]
        },
        {
            city: "UK",
            image: uk,
            address: ["Park House, Regus", "Birmingham - B45 9AH"]
        },
        {
            city: "Canada",
            image: canada,
            address: ["895, Don Mills Road", "Toronto - ON M3C 1W3"]
        }
    ];

    // const socialIcons = [
    //     { img: facebook, href: "#", alt: "Facebook" },
    //     { img: instagram, href: "#", alt: "Instagram" },
    //     { img: linkedin, href: "#", alt: "LinkedIn" },
    //     { img: twitter, href: "#", alt: "Twitter" },
    //     { img: whatsapp, href: "#", alt: "WhatsApp" }
    // ];

    return (
        <footer className="w-full bg-linear-to-r from-gray-800 via-black to-gray-900 text-white py-16 px-6 md:px-12">

            {/* HERO – SAME AS ORIGINAL */}
            <div className="max-w-7xl mx-auto mt-8">
                <h2 className="text-5xl font-semibold mb-4 lg:w-1/2 text-gray-500">
                    Excited?
                </h2>

                <h3 className="text-7xl font-bold mb-4 hover:text-blue-900 cursor-pointer">
                    Let’s Work Together!
                </h3>

                <p className="text-lg lg:w-1/2 text-gray-500">
                    Our success in collaborating with clients is determined by effective
                    communication, mutual understanding, and a shared commitment to achieving goals.
                </p>
            </div>

            {/* BRAND + SERVICES – SAME STRUCTURE */}
            <div className="max-w-7xl mx-auto mt-16">
                <div className="flex flex-col lg:flex-row gap-10">

                    {/* BRAND */}
                    <div className="min-w-60">
                        <img src="/logo/white-logo.webp" alt="Logo" className="w-16" />

                        <div className="mt-4 text-sm space-y-2">
                            <div className="flex gap-2">
                                <MapPin size={16} />
                                <span>10828 Fruitland Dr Studio City, CA 91604</span>
                            </div>
                            <div className="flex gap-2">
                                <Phone size={16} />
                                <span>+1 (424) 533-5520</span>
                            </div>
                            <div className="flex gap-2">
                                <Mail size={16} />
                                <span>info@mfotermi.com</span>
                            </div>

                            {/* <div className="flex gap-3 pt-2">
                                {socialIcons.map((icon, i) => (
                                    <img key={i} src={icon.img} alt={icon.alt} className="h-5 w-5" />
                                ))}
                            </div> */}
                        </div>
                    </div>

                    {/* SERVICES GRID – DESKTOP SAME */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 flex-1">
                        <ServiceList title="WEBSITE" items={websiteServices} />
                        <ServiceList title="MOBILE APP" items={mobileAppServices} />
                        <ServiceList title="MARKETING" items={marketingServices} />
                        <ServiceList title="CREATIVE" items={creativeServices} />
                    </div>
                </div>
            </div>

            {/* INDIA – SAME GRID */}
            <Section
                title="Reach Us Nationwide"
                items={indiaOffices}
                centerHeadingOnDesktop
            />


            {/* GLOBAL – SAME GRID */}
            <Section
                title="Global Presence, One Commitment"
                items={globalOffices}
                centerOnDesktop
            />


        </footer>
    );
}

/* ---------- ORIGINAL COMPONENTS ---------- */

function ServiceList({ title, items }) {
    return (
        <div>
            <h5 className="text-sm font-extrabold tracking-wide">{title}</h5>
            <ul className="text-sm space-y-2 mt-3">
                {items.map((item, i) => (
                    <li key={i} className="flex items-center gap-1 hover:text-blue-600">
                        <ChevronRight size={14} />
                        {item.name}
                    </li>
                ))}
            </ul>
        </div>
    );
}

function Section({
    title,
    items,
    centerOnDesktop = false,
    centerHeadingOnDesktop = false
}) {
    return (
        <div className="max-w-7xl mx-auto mt-16 px-4 md:px-10">

            {/* HEADING */}
            <h4
                className={`text-xl sm:text-2xl font-bold tracking-wide uppercase mt-6
          ${centerHeadingOnDesktop ? "lg:text-center" : ""}
          ${centerOnDesktop ? "lg:text-center" : ""}
        `}
            >
                {title}
            </h4>

            {/* WRAPPER */}
            <div
                className={`
          mt-6
          ${centerOnDesktop ? "lg:flex lg:justify-center" : ""}
        `}
            >
                {/* GRID */}
                <div
                    className={`
            grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3
            ${centerOnDesktop ? "xl:grid-cols-3" : "xl:grid-cols-6"}
            gap-6
          `}
                >
                    {items.map((office, i) => (
                        <LocationCard key={i} office={office} />
                    ))}
                </div>
            </div>
        </div>
    );
}



function LocationCard({ office }) {
    return (
        <div className="flex flex-col gap-2">
            <h6 className="text-base font-bold">{office.city}</h6>

            <div className="flex items-start gap-3">
                <img src={office.image} alt={office.city} className="w-10 h-10 object-contain" />
                <ul className="text-sm leading-relaxed">
                    {office.address.map((line, i) => (
                        <li key={i}>{line}</li>
                    ))}
                </ul>
            </div>
        </div>
    );
}

export default Footer;



