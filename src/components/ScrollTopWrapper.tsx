import { useRef, useEffect, ReactNode, useState } from 'react';

interface ScrollTopWrapperProps {
  children: ReactNode;
  contentWidth: string;
  maxHeight?: string;
}

export default function ScrollTopWrapper({
  children,
  contentWidth,
  maxHeight = '500px',
}: ScrollTopWrapperProps) {
  const fakeScrollRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  useEffect(() => {
    const handleFakeScroll = () => {
      if (contentRef.current && fakeScrollRef.current) {
        contentRef.current.scrollLeft = fakeScrollRef.current.scrollLeft;
      }
    };
    const handleContentScroll = () => {
      if (contentRef.current && fakeScrollRef.current) {
        fakeScrollRef.current.scrollLeft = contentRef.current.scrollLeft;
      }
    };

    fakeScrollRef.current?.addEventListener('scroll', handleFakeScroll);
    contentRef.current?.addEventListener('scroll', handleContentScroll);

    return () => {
      fakeScrollRef.current?.removeEventListener('scroll', handleFakeScroll);
      contentRef.current?.removeEventListener('scroll', handleContentScroll);
    };
  }, []);

  const startDrag = (e: React.MouseEvent) => {
    setIsDragging(true);
    setStartX(e.pageX - (contentRef.current?.offsetLeft || 0));
    setScrollLeft(contentRef.current?.scrollLeft || 0);
  };

  const onDrag = (e: React.MouseEvent) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - (contentRef.current?.offsetLeft || 0);
    const walk = (x - startX) * -1;
    if (contentRef.current) {
      contentRef.current.scrollLeft = scrollLeft + walk;
    }
  };

  const stopDrag = () => setIsDragging(false);

  return (
    <div className="relative w-full select-none">
      <div
        ref={fakeScrollRef}
        className="w-full overflow-x-auto h-3 scrollbar-thin scrollbar-thumb-gray-200 scrollbar-track-transparent"
      >
        <div style={{ width: contentWidth, height: 1 }} />
      </div>

      <div
        ref={contentRef}
        onMouseDown={startDrag}
        onMouseMove={onDrag}
        onMouseUp={stopDrag}
        onMouseLeave={stopDrag}
        className={`overflow-x-auto ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
        style={{ maxHeight }}
      >
        <div style={{ width: contentWidth }}>
          {children}
        </div>
      </div>
    </div>
  );
}
