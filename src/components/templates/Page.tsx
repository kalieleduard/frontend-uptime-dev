'use client';
import { useState, useEffect, ReactNode } from 'react';

import ApplicationLayout from '@rio-cloud/rio-uikit/ApplicationLayout';
import useResizeObserver from '@rio-cloud/rio-uikit/useResizeObserver';
import { SCREEN_MD } from '@rio-cloud/rio-uikit/DeviceUtils';
import Header from './Header';
import LeftSidebar from './LeftSidebar';
import RightSidebar from './RightSidebar';
import SubnavigationHeader from './SubnavigationHeader';

interface IHeaderProps {
  children: ReactNode;
}

export default ({ children }: IHeaderProps) => {
  // Listen for resize changes of the target element defined by the ref
  // Note: this is for demo purpose only when resizing the demo playground.
  // The SubNavigation component handles this case internally
  const { ref } = useResizer();

  return (
    <ApplicationLayout
      className="MyServiceLayout bg-lighter height-500"
      layoutRef={ref}
    >
      <Header />
      <LeftSidebar />

      <SubnavigationHeader>{children}</SubnavigationHeader>
    </ApplicationLayout>
  );
};

const useResizer = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [ref, observerEntry] = useResizeObserver();
  const contentRect = observerEntry?.contentRect;
  useEffect(() => {
    if (!contentRect) {
      return;
    }
    const width = Math.round(contentRect.width);
    if (width <= SCREEN_MD) {
      setIsMobile(true);
    } else {
      setIsMobile(false);
    }
  }, [contentRect]);

  return { ref, isMobile };
};
