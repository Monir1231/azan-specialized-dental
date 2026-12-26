import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { CalendarCheck, Menu, X } from "lucide-react";
import { DESKTOP_NAV_LINKS, NAV_LINKS } from "../../constants/site.js";
import data from "../../data/data.json";
import { clinic, telLink } from "../../utils/whatsapp.js";
import Logo from "../common/Logo.jsx";
import { FacebookIcon } from "../common/icons.jsx";
import {
  handleBookClick,
  scrollToAppointmentForm,
} from "../../utils/booking.js";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const linkCls = ({ isActive }) =>
    `rounded-full px-3 py-2 text-sm font-bold transition xl:px-3.5 ${isActive ? "bg-lightblue text-primary" : "text-heading hover:bg-lightblue hover:text-primary active:bg-sectionbg"}`;

  return (
    <>
      <div className="bg-navy text-white">
        <div className="mx-auto flex site-container flex-nowrap items-center justify-end min-[400px]:justify-between gap-x-3 gap-y-0 px-3 py-1 text-[11px] sm:px-6 sm:py-2 font-semibold sm:px-6 sm:text-[13px] lg:px-8">
          <span className="hidden min-[400px]:inline">
            {data.openingHours.display}
          </span>
          <span className="hidden md:inline">{clinic.address}</span>
          <span className="flex items-center gap-3">
            <a
              href={data.social.facebook[0].url}
              target="_blank"
              rel="noreferrer"
              aria-label={`${clinic.fullName} on Facebook`}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white/12 transition hover:bg-white hover:text-primary active:scale-95"
            >
              <FacebookIcon className="h-4 w-4" />
            </a>
            <a
              href={telLink}
              className="inline-flex min-h-11 items-center whitespace-nowrap font-extrabold transition hover:text-sky-200 hover:underline active:text-sky-300"
            >
              Call: {clinic.phoneDisplay}
            </a>
          </span>
        </div>
      </div>
      <header className="sticky top-0 z-40 border-b border-borderblue bg-white/95 shadow-[0_4px_24px_rgba(15,75,145,0.06)] backdrop-blur">
        <div className="mx-auto flex min-h-16 site-container items-center gap-2 px-3 sm:gap-3 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="flex min-h-11 min-w-0 items-center"
            aria-label={`${clinic.fullName} home`}
          >
            <Logo subline={clinic.fullName} />
          </Link>

          <nav
            className="ml-auto hidden items-center lg:flex"
            aria-label="Main"
          >
            {DESKTOP_NAV_LINKS.map(([label, to]) => (
              <NavLink key={to} to={to} end={to === "/"} className={linkCls}>
                {label}
              </NavLink>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-2 lg:ml-3">
            <Link
              to="/appointment"
              onClick={handleBookClick}
              className="blue-gradient btn-primary hidden min-h-11 items-center gap-2 whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-extrabold text-white shadow-card transition md:inline-flex"
            >
              <CalendarCheck className="h-5 w-5" />
              Book Appointment
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-lightblue text-primary transition hover:bg-primary hover:text-white active:scale-95 lg:hidden"
            >
              {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {open && (
          <nav
            className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-borderblue bg-white px-4 pb-6 pt-3 lg:hidden"
            aria-label="Mobile"
          >
            <div className="grid gap-1">
              {NAV_LINKS.map(([label, to]) => (
                <NavLink
                  key={to}
                  to={to}
                  end={to === "/"}
                  className={({ isActive }) =>
                    `flex min-h-12 items-center rounded-2xl px-4 py-3 font-extrabold ${isActive ? "bg-lightblue text-primary" : "text-heading hover:bg-lightblue active:bg-sectionbg"}`
                  }
                >
                  {label}
                </NavLink>
              ))}
              <Link
                to="/appointment"
                onClick={(e) => {
                  setOpen(false);
                  // Menu locks body scroll while open: close it first, then
                  // scroll to the form once the page can move again.
                  if (document.getElementById("appointment-form")) {
                    e.preventDefault();
                    setTimeout(() => scrollToAppointmentForm(), 80);
                  } else {
                    handleBookClick(e);
                  }
                }}
                className="blue-gradient btn-primary mt-3 flex min-h-12 items-center justify-center gap-2 rounded-full px-5 py-3 font-extrabold text-white"
              >
                <CalendarCheck className="h-5 w-5" />
                Book Appointment
              </Link>
            </div>
          </nav>
        )}
      </header>
    </>
  );
}
