// src/components/shared/Sidebar.jsx
// https://uizard.io/templates/web-app-templates/expense-tracking-web-app/

// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import { faHome, faExchangeAlt, faChartLine, faCog } from "@fortawesome/free-solid-svg-icons";
// import { useNavigate } from "react-router-dom";

// const iconMap = {
//   Home: faHome,
//   Transactions: faExchangeAlt,
//   Reports: faChartLine,
//   Settings: faCog,
// };

// export default function Sidebar({ 
//   heading = "Dashboard", 
//   menuItems = [], 
//   selectedMenu, 
//   setSelectedMenu, 
//   dontShow = false
// }) {
//   const navigate = useNavigate();

//   if (dontShow) return null;

//   return (
//     <div
//       style={{
//         backgroundColor: "#f9f9f9",  // light grey background
//         width: "100%",
//         maxWidth: "400px",
//         padding: "1rem",
//         color: "#555",  // default dark grey text
//       }}
//     >
//       <h4 style={{ color: "#555", marginBottom: "1rem" }}>{heading}</h4>

//       <ul style={{ listStyle: "none", paddingLeft: 0 }}>
//         {menuItems
//           .filter(item => !item.dontShow)
//           .map((item, idx) => {
//             const isSelected = selectedMenu === item.label;
//             return (
//               <li
//                 key={idx}
//                 onClick={() => {
//                   setSelectedMenu(item.label);
//                   navigate(item.path);
//                 }}
//                 style={{
//                   cursor: "pointer",
//                   display: "flex",
//                   alignItems: "center",
//                   marginBottom: "1rem",
//                   fontWeight: isSelected ? "bold" : "normal",
//                   color: isSelected ? "#000" : "#555", // black if selected, else dark grey
//                 }}
//               >
//                 <FontAwesomeIcon
//                   icon={iconMap[item.label] || faCog}
//                   style={{
//                     marginRight: "0.5rem",
//                     color: "#000",  // icons always black
//                   }}
//                 />
//                 {item.label}
//               </li>
//             );
//           })}
//       </ul>
//     </div>
//   );
// }


import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHome,
  faExchangeAlt,
  faChartLine,
  faCog,
  faBuilding,
  faFolder,
  faUserCircle,
  faChevronUp,
  faChevronDown,
  faSignOutAlt,
  faUsers,
  faBell,
  faCreditCard,
  faStar,
  faUser,
} from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from "react-router-dom";

const iconMap = {
  Home: faHome,
  Transactions: faExchangeAlt,
  Reports: faChartLine,
  Settings: faCog,
  Projects: faFolder,
  Team: faUsers,
  Logout: faSignOutAlt,
};

export default function Sidebar({
  heading = "Dashboard",
  menuItems = [],
  selectedMenu,
  setSelectedMenu,
  dontShow = false,
}) {
  const navigate = useNavigate();
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  if (dontShow) return null;

  return (
    <div
      style={{
        width: "260px",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        backgroundColor: "#fff",
        borderRight: "1px solid #e5e7eb",
      }}
    >
      {/* Top Section */}
      <div>
        {/* Company Heading */}
        <div
          style={{
            padding: "1rem",
            borderBottom: "1px solid #e5e7eb",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontWeight: "600",
            fontSize: "0.95rem",
          }}
        >
          <span>
            <FontAwesomeIcon
              icon={faBuilding}
              style={{ marginRight: "0.5rem" }}
            />
            {heading}
          </span>
        </div>

        {/* Section Title */}
        <div
          style={{
            marginTop: "1rem",
            marginBottom: "0.5rem",
            paddingLeft: "1rem",
            fontSize: "0.75rem",
            fontWeight: "600",
            color: "#6b7280",
            textTransform: "uppercase",
          }}
        >
          Platform
        </div>

        {/* Menu Items */}
        <ul style={{ listStyle: "none", paddingLeft: 0, margin: 0 }}>
          {menuItems
            .filter((item) => !item.dontShow)
            .map((item, idx) => {
              const isSelected = selectedMenu === item.label;
              return (
                <li
                  key={idx}
                  onClick={() => {
                    setSelectedMenu(item.label);
                    navigate(item.path);
                  }}
                  style={{
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    padding: "0.6rem 1rem",
                    fontWeight: isSelected ? "600" : "400",
                    backgroundColor: isSelected ? "#f3f4f6" : "transparent",
                    color: isSelected ? "#111827" : "#374151",
                  }}
                >
                  <FontAwesomeIcon
                    icon={iconMap[item.label] || faCog}
                    style={{
                      marginRight: "0.75rem",
                      fontSize: "1rem",
                      color: isSelected ? "#111827" : "#6b7280",
                    }}
                  />
                  {item.label}
                </li>
              );
            })}
        </ul>

        {/* Management Section */}
        <div
          style={{
            marginTop: "1rem",
            marginBottom: "0.5rem",
            paddingLeft: "1rem",
            fontSize: "0.75rem",
            fontWeight: "600",
            color: "#6b7280",
            textTransform: "uppercase",
          }}
        >
          Management
        </div>
        <ul style={{ listStyle: "none", paddingLeft: 0, margin: 0 }}>
          {[
            { label: "Projects", path: "/projects" },
            { label: "Team", path: "/team" },
          ].map((item, idx) => {
            const isSelected = selectedMenu === item.label;
            return (
              <li
                key={idx}
                onClick={() => {
                  setSelectedMenu(item.label);
                  navigate(item.path);
                }}
                style={{
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  padding: "0.6rem 1rem",
                  fontWeight: isSelected ? "600" : "400",
                  backgroundColor: isSelected ? "#f3f4f6" : "transparent",
                  color: isSelected ? "#111827" : "#374151",
                }}
              >
                <FontAwesomeIcon
                  icon={iconMap[item.label] || faCog}
                  style={{
                    marginRight: "0.75rem",
                    fontSize: "1rem",
                    color: isSelected ? "#111827" : "#6b7280",
                  }}
                />
                {item.label}
              </li>
            );
          })}
        </ul>
      </div>

      {/* Bottom Section - User Info */}
      <div style={{ borderTop: "1px solid #e5e7eb", position: "relative" }}>
        <div
          onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
          style={{
            padding: "1rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            cursor: "pointer",
          }}
        >
          <div style={{ display: "flex", alignItems: "center" }}>
            <FontAwesomeIcon
              icon={faUserCircle}
              style={{
                fontSize: "2rem",
                marginRight: "0.75rem",
                color: "#6b7280",
              }}
            />
            <div>
              <div style={{ fontWeight: "500", fontSize: "0.9rem" }}>shadcn</div>
              <div style={{ fontSize: "0.8rem", color: "#6b7280" }}>
                m@example.com
              </div>
            </div>
          </div>
          <FontAwesomeIcon icon={isUserMenuOpen ? faChevronUp : faChevronDown} />
        </div>

        {/* Dropdown Popup */}
        {isUserMenuOpen && (
          <div
            style={{
              position: "absolute",
              bottom: "60px",
              left: "0",
              width: "100%",
              background: "#fff",
              border: "1px solid #e5e7eb",
              borderRadius: "0.5rem",
              boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
              zIndex: 50,
            }}
          >

            {[
              { label: "Upgrade to Pro", icon: faStar },
              { label: "Account", icon: faUser },
              { label: "Billing", icon: faCreditCard },
              { label: "Notifications", icon: faBell },
              { label: "Log out", icon: faSignOutAlt },
            ].map((item, idx) => (
              <div
                key={idx}
                style={{
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  padding: "0.75rem 1rem",
                  color: "#374151",
                }}
              >
                <FontAwesomeIcon
                  icon={item.icon}
                  style={{ marginRight: "0.75rem", color: "#6b7280" }}
                />
                {item.label}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
