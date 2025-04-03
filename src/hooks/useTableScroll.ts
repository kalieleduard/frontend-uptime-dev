import { useEffect, useRef, useState } from "react";

function useTableScroll() {
    const [scrolledClass, setScrolledClass] = useState(false);
    const scrollableTableRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        const scrollableTable = document.querySelector(".scrollabe-table");
        let isDragging = false;
        let startX = 0;
        let scrollLeft = 0;

        if (scrollableTable) {
            const onMouseDown = (e: any) => {
                isDragging = true;
                scrollableTable.classList.add("active");
                startX = e.pageX - (scrollableTable as HTMLElement).offsetLeft;
                scrollLeft = scrollableTable.scrollLeft;
            };

            const onMouseMove = (e: any) => {
                if (!isDragging) return;
                e.preventDefault();
                const x = e.pageX - (scrollableTable as HTMLElement).offsetLeft;
                const walk = (x - startX) * 2;
                scrollableTable.scrollLeft = scrollLeft - walk;
            };

            const onMouseUpOrLeave = () => {
                isDragging = false;
                scrollableTable.classList.remove("active");
            };

            scrollableTable.addEventListener("mousedown", onMouseDown);
            scrollableTable.addEventListener("mousemove", onMouseMove);
            scrollableTable.addEventListener("mouseup", onMouseUpOrLeave);
            scrollableTable.addEventListener("mouseleave", onMouseUpOrLeave);

            return () => {
                scrollableTable.removeEventListener("mousedown", onMouseDown);
                scrollableTable.removeEventListener("mousemove", onMouseMove);
                scrollableTable.removeEventListener("mouseup", onMouseUpOrLeave);
                scrollableTable.removeEventListener("mouseleave", onMouseUpOrLeave);
            };
        }
    }, []);

    useEffect(() => {
        const scrollContainer = document.querySelector(".scrollbar-view");
        if (!scrollContainer) return;

        const handleScroll = () => {
            const scrollPosition = scrollContainer.scrollTop;
            const threshold = 270;
            const hasScrolled = scrollPosition > threshold;
            setScrolledClass(hasScrolled);
        };

        scrollContainer.addEventListener("scroll", handleScroll, { passive: true });
        handleScroll();

        return () => {
            scrollContainer.removeEventListener("scroll", handleScroll);
        };
    }, []);

    return { scrolledClass, scrollableTableRef };
}

export default useTableScroll;