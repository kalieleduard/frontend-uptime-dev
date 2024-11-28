import { useNavigate } from "react-router-dom";
import ApplicationLayout from "@rio-cloud/rio-uikit/ApplicationLayout";
import { useState } from "react";
import ChatMessages from "../components/chatMessages";
import Calendar from "../components/calendar";

export default () => {
  const navigate = useNavigate(); // Substituindo useRouter do Next.js por useNavigate do React Router
  const [showChatBar, setShowChatBar] = useState(false);
  const [showCalendar, setShowCalendar] = useState(false);

  const handleShowChatBar = () => {
    setShowChatBar(!showChatBar);
  };

  const handleCalendar = () => {
    setShowCalendar(!showCalendar);
  };

  const handleNavigation = () => {
    navigate("/new-page"); // Exemplo de navegação programática para outra página
  };

  return (
    <ApplicationLayout.Sidebar>
      <div className="icons-col">
        <span className="rioglyph rioglyph-truck"></span>

        <div className="display-flex flex-column align-items-center icons-col__bottom">
          <span
            onClick={handleShowChatBar}
            className="rioglyph rioglyph-chat position-relative"
          >
            <div className="calendar-alert">1</div>
          </span>
          <span
            onClick={handleCalendar}
            className="rioglyph rioglyph-calendar"
          ></span>
          <span
            className="rioglyph rioglyph-chevron-right"
            onClick={handleNavigation}
          ></span>
        </div>
      </div>

      {showChatBar && (
        <div className="chat-bar">
          <ChatMessages />
        </div>
      )}

      {showCalendar && (
        <div className="calendar">
          <Calendar closeSidebar={() => handleCalendar()} />
        </div>
      )}
    </ApplicationLayout.Sidebar>
  );
};
