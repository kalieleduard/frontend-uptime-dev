import { useRouter } from 'next/navigation';
import {
  ApplicationLayout,
  AssetTree,
  TreeCategory,
} from '@rio-cloud/rio-uikit';
import { useState } from 'react';
import ChatMessages from '../chatMessages';
import Calendar from '../calendar';

export default () => {
  const router = useRouter();
  const [showChatBar, setShowChatBar] = useState(false);
  const [showCalendar, setShowCalendar] = useState(false);

  const handleChangeCategories = (categoryId: string) => {
    if (categoryId === 'home') {
      router.push('/');
    }
  };

  const handleShowChatBar = () => {
    setShowChatBar(!showChatBar); // Alterna a visibilidade do chat
  };

  const handleCalendar = () => {
    setShowCalendar(!showCalendar);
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
          <span className="rioglyph rioglyph-chevron-right"></span>
        </div>
      </div>

      {showChatBar && (
        <div className="chat-bar">
          <ChatMessages />
        </div>
      )}

      {showCalendar && (
        <div className="calendar">
          <Calendar />
        </div>
      )}
    </ApplicationLayout.Sidebar>
  );
};
