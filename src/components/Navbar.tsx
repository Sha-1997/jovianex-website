"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "@/components/ThemeContext";

import {
  Sun,
  Moon,
  Menu,
  X,
  ArrowRight,
  House,
  CircleUserRound,
  Blocks,
  BriefcaseBusiness,
  Users,
  Mail,
} from "lucide-react";

import Logo from "@/components/Logo";


const navLinks = [
  { title: "Home", path: "/#home", icon: House },
  { title: "About", path: "/#about", icon: CircleUserRound },
  { title: "Ecosystem", path: "/#ecosystem", icon: Blocks },
  { title: "Solutions", path: "/#solutions", icon: BriefcaseBusiness },
  { title: "Careers", path: "/#careers", icon: Users },
  { title: "Contact", path: "/#contact", icon: Mail },
];


export default function Navbar() {

  const { theme, toggleTheme } = useTheme();

  const pathname = usePathname();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [activeSection, setActiveSection] =
    useState("home");


  /*
    Close menu after route change
  */
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);


  /*
    Prevent body scroll + prevent CLS
  */
  useEffect(() => {

    if (mobileMenuOpen) {

      const scrollbarWidth =
        window.innerWidth -
        document.documentElement.clientWidth;


      document.body.style.overflow = "hidden";

      document.body.style.paddingRight =
        `${scrollbarWidth}px`;

    } else {

      document.body.style.overflow = "";

      document.body.style.paddingRight = "";

    }


    return () => {

      document.body.style.overflow = "";

      document.body.style.paddingRight = "";

    };

  }, [mobileMenuOpen]);



  /*
    Scroll spy
  */
  useEffect(() => {


    if (pathname !== "/") {

      setActiveSection("");

      return;

    }


    const sectionIds = [
      "home",
      "about",
      "ecosystem",
      "solutions",
      "careers",
      "contact",
    ];


    const elements =
      sectionIds
        .map((id) =>
          document.getElementById(id)
        )
        .filter(Boolean) as HTMLElement[];



    const observer =
      new IntersectionObserver(
        (entries) => {

          entries.forEach((entry) => {

            if (entry.isIntersecting) {

              setActiveSection(
                entry.target.id
              );

            }

          });

        },
        {
          rootMargin:
            "-40% 0px -50% 0px",
          threshold: 0,
        }
      );



    elements.forEach((element) =>
      observer.observe(element)
    );



    const handleScroll = () => {

      if (window.scrollY < 100) {

        setActiveSection("home");

      }

    };


    window.addEventListener(
      "scroll",
      handleScroll,
      {
        passive:true,
      }
    );



    return () => {

      observer.disconnect();

      window.removeEventListener(
        "scroll",
        handleScroll
      );

    };


  }, [pathname]);





  const isLinkActive = (
    linkPath:string
  ) => {

    const [
      path,
      hash
    ] = linkPath.split("#");



    if (
      pathname === "/" &&
      hash
    ) {

      return activeSection === hash;

    }



    if (
      pathname !== "/" &&
      pathname === path
    ) {

      return true;

    }


    return false;

  };





  const handleSectionNavigation = (
    e:React.MouseEvent<HTMLAnchorElement>,
    path:string
  ) => {


    const sectionId =
      path.split("#")[1];


    if(!sectionId)
      return;



    if(pathname === "/") {


      e.preventDefault();



      const section =
        document.getElementById(
          sectionId
        );



      if(section){

        section.scrollIntoView({
          behavior:"smooth",
          block:"start",
        });



        window.history.replaceState(
          null,
          "",
          `/#${sectionId}`
        );


        setActiveSection(
          sectionId
        );

      }

    }

  };




  return (

    <header
      className="
      sticky 
      top-0 
      z-50 
      w-full 
      glass-nav
      "
    >

      <div
        className="
        mx-auto 
        max-w-7xl 
        px-6 
        lg:px-8
        "
      >

        <div
          className="
          flex 
          h-20 
          items-center 
          justify-between
          "
        >


          {/* Logo */}

          <div className="flex lg:flex-1">

            <Link
              href="/"
              className="flex items-center"
            >

              <Logo
                className="
                h-8.5 
                w-8.5 
                md:h-10 
                md:w-10 
                lg:h-11 
                lg:w-11
                "
                showText
              />

            </Link>

          </div>





          {/* Desktop Nav */}

          <nav
            className="
            hidden 
            lg:flex 
            lg:gap-x-8
            "
          >

            {
              navLinks.map((link)=>{

                const active =
                  isLinkActive(
                    link.path
                  );


                return (

                  <Link
                    key={link.title}
                    href={link.path}
                    onClick={(e)=>
                      handleSectionNavigation(
                        e,
                        link.path
                      )
                    }
                    className={`
                    py-3
                    text-sm
                    font-semibold
                    transition-colors

                    ${
                      active
                      ?
                      "text-brand-blue dark:text-brand-sky"
                      :
                      "text-navy-800 dark:text-navy-200 hover:text-brand-blue"
                    }
                    `}
                  >

                    {link.title}

                  </Link>

                );

              })
            }

          </nav>






          {/* Desktop Actions */}

          <div
            className="
            hidden 
            lg:flex 
            lg:flex-1 
            lg:justify-end 
            lg:items-center 
            lg:gap-x-6
            "
          >

            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="
              rounded-full
              p-2
              transition-all
              hover:bg-navy-100
              dark:hover:bg-navy-800
              "
            >

              {
                theme==="dark"
                ?
                <Sun className="h-5 w-5"/>
                :
                <Moon className="h-5 w-5"/>
              }

            </button>



            <Link
              href="/#contact"
              onClick={(e)=>
                handleSectionNavigation(
                  e,
                  "/#contact"
                )
              }
              className="
              btn-primary-standard 
              btn-md
              group
              "
            >

              Business Enquiry

              <ArrowRight
                className="
                ml-2 
                h-4 
                w-4
                transition-transform
                group-hover:translate-x-1
                "
              />

            </Link>


          </div>






          {/* Mobile Buttons */}

          <div
            className="
            flex
            items-center
            gap-x-4
            lg:hidden
            "
          >

            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="rounded-full p-2"
            >

              {
                theme==="dark"
                ?
                <Sun className="h-5 w-5"/>
                :
                <Moon className="h-5 w-5"/>
              }

            </button>



            <button
              onClick={()=>
                setMobileMenuOpen(
                  !mobileMenuOpen
                )
              }
              aria-label="Toggle menu"
              className="rounded-lg p-2"
            >

              {
                mobileMenuOpen
                ?
                <X className="h-6 w-6"/>
                :
                <Menu className="h-6 w-6"/>
              }

            </button>


          </div>


        </div>

      </div>






      {/* Mobile Menu */}

      <div
        className={`
        fixed
        inset-x-0
        top-20
        bottom-0
        z-40
        overflow-y-auto
        px-6
        py-6
        lg:hidden
        bg-white/80
        dark:bg-navy-950/80
        backdrop-blur-xl
        transition-all
        duration-200

        ${
          mobileMenuOpen
          ?
          "opacity-100 translate-y-0"
          :
          "opacity-0 -translate-y-5 pointer-events-none"
        }

        `}
      >

        <div className="space-y-6">


          {
            navLinks.map((link)=>{

              const Icon =
                link.icon;


              return (

                <Link
                  key={link.title}
                  href={link.path}
                  onClick={(e)=>{

                    handleSectionNavigation(
                      e,
                      link.path
                    );

                    setMobileMenuOpen(false);

                  }}
                  className="
                  flex
                  items-center
                  gap-3
                  py-2
                  text-lg
                  font-semibold
                  "
                >

                  <Icon
                    className="
                    h-5
                    w-5
                    "
                  />

                  {link.title}

                </Link>

              );

            })
          }


        </div>


      </div>


    </header>

  );

}