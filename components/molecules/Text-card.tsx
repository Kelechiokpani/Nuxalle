interface SectionData {
    title: string;
    content: string[];
    titleColor?: string;
}

interface WidgetProps {
    content: SectionData[];
}


const Text_Card =({ content }: WidgetProps)=> {
    return (
        <div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 lg:p-28 pt-10">
                {/*<div className="flex flex-col md:flex-row justify-between p-6 lg:p-28 pt-10">*/}
                {content.map((section, index) => (
                    <div key={index}
                        // className="md:w-1/2 mb-6 md:mb-0 lg:p-8"
                         className="mb-6 lg:mb-0 lg:p-8"
                    >

                        <h2 className="text-3xl font-bold mb-8" style={{color: section.titleColor}}>
                            {section.title}
                        </h2>
                        {section.content.map((paragraph, idx) => (
                            <p key={idx} className="text-muted-foreground mb-8 ax-w-lg mx-auto">
                                {paragraph}
                            </p>
                        ))}
                    </div>
                ))}
            </div>
        </div>
    );
}


export default Text_Card