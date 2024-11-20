import Image, { StaticImageData } from 'next/image';


interface ContentProps {
    content: {
        heading: string;
        paragraphs: string[];
        companyLink: {
            name: string;
            url: string;
        };
        image: {
            src: string | StaticImageData;
            alt: string;
        };
    };
    imagePosition?: 'left' | 'right';
}



const Image_Text =({ content, imagePosition = 'right' }: ContentProps)=> {
    return (
        <div
            className={`flex flex-col gap-10 md:flex-row lg:mt-20 ${
                imagePosition === 'left' ? 'md:flex-row-reverse' : 'md:flex-row'
            } text-foreground`}
        >
            <div className="md:w-1/2 mt-8 lg:p-8">
                <h2 className="text-3xl font-bold mb-4">{content.heading}</h2>
                {content.paragraphs.slice(0, 2).map((paragraph, index) => (
                    <p key={index} className="text-muted-foreground mb-4 mt-8">{paragraph}</p>
                ))}
                <p className="text-muted-foreground mt-8">
                    {content.paragraphs[2].split('Nuzelle')[0]}
                    <a href={content.companyLink.url} className="text-primary underline">
                        {content.companyLink.name}
                    </a>
                    {content.paragraphs[2].split('Nuzelle')[1]}
                </p>
            </div>
            <div className="md:w-1/2 flex justify-center items-center mt-4">

                <div className="flex justify-start ">
                    <Image
                        src={content.image.src}
                        alt={content.heading}
                        width={700}
                        height={400}
                        className="rounded-lg shadow-lg"
                    />
                </div>
                {/*<img src={content.image.src} alt={content.image.alt} className="rounded-lg shadow-lg"/>*/}
            </div>
        </div>
    )
}

export default Image_Text