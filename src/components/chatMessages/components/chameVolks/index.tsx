import BlipChat from "./blipChat";

const ChameVolks: React.FC<{ handleBackToList: () => void }> = ({ handleBackToList }) => {
  const selectedCode = { title: 'teste', code: 'a3VubGFib3Q6YTRkMGY4NTEtZGRmZi00MmIyLWE3ZWQtNGU4MjdjMThlMGQ3' };

  return (
    <div className="chat-view flex flex-col h-full">
      <div className="chat-header flex justify-between items-center bg-black text-white px-4 py-2">
        <button
          onClick={handleBackToList}
          className="text-white focus:outline-none"
        >
          <span className="rioglyph rioglyph-arrow-left text-color-primary"></span>
        </button>
        <h3 className="text-size-h4 font-bold insert-title">Mensagens</h3>
      </div>

      <div className="h-full w-full">
        <BlipChat
          accessibilityLabel={selectedCode.title}
          appKey={selectedCode.code}
        />
      </div>
    </div>
  );
};

export default ChameVolks;