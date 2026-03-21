import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      "nav": {
        "home": "Home",
        "catalog": "Catalog",
        "contact": "Contact"
      },
      "home": {
        "hero_title": "Masterpiece Furniture,<br/>Designed for You.",
        "hero_sub": "Elevate your living spaces with bespoke, handcrafted woodwork tailored to your exact specifications.",
        "cta_catalog": "View Our Catalog",
        "cta_contact": "Contact Us",
        "features_title": "Why Choose Furni",
        "features_sub": "The hallmark of uncompromising quality and design.",
        "feat1_title": "Custom Design",
        "feat1_desc": "Every piece is uniquely designed to fit your space and your personal aesthetic perfectly.",
        "feat2_title": "Premium Materials",
        "feat2_desc": "We source only the finest hardwoods, metals, and fabrics to ensure longevity and beauty.",
        "feat3_title": "Expert Craftsmanship",
        "feat3_desc": "Our master artisans bring decades of experience to every joint, finish, and detail.",
        "proj_title": "Featured Projects",
        "proj_sub": "Explore some of our recent custom installations.",
        "proj_view_all": "View All",
        "cta_ready": "Ready to transform your space?",
        "cta_ready_sub": "Schedule a consultation with our design team and let's turn your vision into a reality.",
        "start_project": "Start Your Project"
      },
      "catalog": {
        "title": "Project Catalog",
        "sub": "A gallery of our finest realized custom furniture projects.",
        "back": "Back to Catalog",
        "client": "Client",
        "year": "Year",
        "materials": "Materials",
        "projects": {
          "modern-oak-kitchen": {
            "title": "Modern Oak Kitchen",
            "desc": "Complete custom cabinetry and stunning black marble island. Warm under-cabinet lighting creates an inviting atmosphere perfect for entertaining.",
            "client": "Private Residence",
            "materials": "Solid Oak, Black Matte Marble, Brass Finishings"
          },
          "minimalist-wardrobe": {
            "title": "Minimalist Wardrobe",
            "desc": "Matte black finish with integrated LED lighting and premium organization. Designed for a luxury master bedroom.",
            "client": "Penthouse Suite",
            "materials": "Matte Black Laminate, American Oak, Integrated LED"
          },
          "living-room-set": {
            "title": "Walnut Living Room Set",
            "desc": "Custom entertainment center with floating shelves and ambient lighting. Features hidden cable management systems.",
            "client": "Downtown Loft",
            "materials": "Rich Walnut, Powder-coated Steel, Tempered Glass"
          }
        }
      },
      "contact": {
        "title": "Contact Us",
        "sub": "We'd love to hear from you. Let's start crafting your vision.",
        "location": "Location",
        "phone": "Phone",
        "email": "Email",
        "hours": "Working Hours",
        "hours_desc": "Workshop: Monday - Friday, 8:00 AM - 5:00 PM<br/>Showroom: By Appointment",
        "form": {
          "fname": "First Name",
          "lname": "Last Name",
          "email_full": "Email Address",
          "ptype": "Project Type",
          "pdetails": "Project Details",
          "send": "Send Inquiry",
          "opts": {
            "kitchen": "Custom Kitchen",
            "wardrobe": "Wardrobe / Closet",
            "living": "Living Room Furniture",
            "other": "Other"
          }
        }
      },
      "footer": {
        "slogan": "Transforming spaces with masterful, custom-built furniture tailored to your exquisite taste.",
        "nav": "Navigation",
        "contact": "Contact Us",
        "follow": "Follow Us",
        "rights": "Furni Custom Furniture. All rights reserved."
      }
    }
  },
  ka: {
    translation: {
      "nav": {
        "home": "მთავარი",
        "catalog": "კატალოგი",
        "contact": "კონტაქტი"
      },
      "home": {
        "hero_title": "შედევრი ავეჯი,<br/>შექმნილი თქვენთვის.",
        "hero_sub": "გაამდიდრეთ თქვენი საცხოვრებელი სივრცე ხელით დამზადებული, ინდივიდუალური ავეჯით, რომელიც ზუსტად ერგება თქვენს მოთხოვნებს.",
        "cta_catalog": "ნახეთ კატალოგი",
        "cta_contact": "დაგვიკავშირდით",
        "features_title": "რატომ Furni",
        "features_sub": "უკომპრომისო ხარისხისა და დიზაინის გარანტია.",
        "feat1_title": "ინდივიდუალური დიზაინი",
        "feat1_desc": "თითოეული დეტალი იქმნება თქვენი სივრცისა და პირადი გემოვნების გათვალისწინებით.",
        "feat2_title": "პრემიუმ მასალები",
        "feat2_desc": "ვიყენებთ მხოლოდ საუკეთესო ხეს, ლითონსა და ქსოვილებს ხანგრძლივი და ლამაზი შედეგისთვის.",
        "feat3_title": "პროფესიონალი ოსტატები",
        "feat3_desc": "ჩვენი გამოცდილი ოსტატები უზრუნველყოფენ თითოეული დეტალის იდეალურ დამუშავებას.",
        "proj_title": "გამორჩეული პროექტები",
        "proj_sub": "დაათვალიერეთ ჩვენი ბოლო ნამუშევრები.",
        "proj_view_all": "ყველას ნახვა",
        "cta_ready": "მზად ხართ შეცვალოთ თქვენი სივრცე?",
        "cta_ready_sub": "ჩაეწერეთ კონსულტაციაზე ჩვენს დიზაინერთან და ვაქციოთ თქვენი ხედვა რეალობად.",
        "start_project": "პროექტის დაწყება"
      },
      "catalog": {
        "title": "პროექტების კატალოგი",
        "sub": "ჩვენი საუკეთესო, რეალიზებული ავეჯის პროექტების გალერეა.",
        "back": "კატალოგში დაბრუნება",
        "client": "კლიენტი",
        "year": "წელი",
        "materials": "მასალები",
        "projects": {
          "modern-oak-kitchen": {
            "title": "თანამედროვე მუხის სამზარეულო",
            "desc": "სრული ინდივიდუალური სამზარეულო შავი მარმარილოს კუნძულით. კაბინეტების ქვეშ არსებული თბილი განათება მყუდრო ატმოსფეროს ქმნის.",
            "client": "კერძო სახლი",
            "materials": "მუხის მასივი, შავი მარმარილო, თითბერის დეტალები"
          },
          "minimalist-wardrobe": {
            "title": "მინიმალისტური გარდერობი",
            "desc": "შავი მქრქალი ზედაპირი ინტეგრირებული LED განათებით და პრემიუმ ორგანიზატორებით. შექმნილია ძვირადღირებული საძინებლისთვის.",
            "client": "პენტჰაუსი",
            "materials": "შავი ლამინატი, ამერიკული მუხა, LED განათება"
          },
          "living-room-set": {
            "title": "კაკლის მისაღები ოთახის ავეჯი",
            "desc": "განთავსების ცენტრი მცურავი თაროებითა და ფარული კაბელების სისტემით.",
            "client": "ლოფტი ცენტრში",
            "materials": "კაკლის ხე, რკინა, ნაწრთობი მინა"
          }
        }
      },
      "contact": {
        "title": "დაგვიკავშირდით",
        "sub": "ჩვენ სიამოვნებით მოგისმენთ. დავიწყოთ თქვენი ხედვის რეალიზაცია.",
        "location": "მისამართი",
        "phone": "ტელეფონი",
        "email": "ელ. ფოსტა",
        "hours": "სამუშაო საათები",
        "hours_desc": "სახელოსნო: ორშაბათი - პარასკევი, 8:00 - 17:00<br/>შოურუმი: წინასწარი ჩაწერით",
        "form": {
          "fname": "სახელი",
          "lname": "გვარი",
          "email_full": "ელ. ფოსტა",
          "ptype": "პროექტის ტიპი",
          "pdetails": "პროექტის დეტალები",
          "send": "გაგზავნა",
          "opts": {
            "kitchen": "სამზარეულო",
            "wardrobe": "გარდერობი",
            "living": "მისაღები ოთახი",
            "other": "სხვა"
          }
        }
      },
      "footer": {
        "slogan": "გაამდიდრეთ სივრცე ოსტატურად დამზადებული ავეჯით, რომელიც თქვენს გემოვნებაზეა მორგებული.",
        "nav": "ნავიგაცია",
        "contact": "კონტაქტი",
        "follow": "შემოგვიერთდით",
        "rights": "Furni Custom Furniture. ყველა უფლება დაცულია."
      }
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'ka',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
