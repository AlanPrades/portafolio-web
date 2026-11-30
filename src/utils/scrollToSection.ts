
export const ScrollToSection = (sectionId: string) => {
    if (sectionId === "#") {
        window.scrollTo({top: 0, behavior: "smooth"});
        return
    }

    const element = document.querySelector<HTMLElement>(sectionId);

    if (element) {
        element.scrollIntoView({behavior: "smooth", block: "start"});
    }
}