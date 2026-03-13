export default function Support(){
    const images=[
        'coursera.png',
        'udemy.png',
        'adobe.png',
        'amazon.png',
        'AMD.png',
        'linkedin.png',
    ];
    const st=[
        'w-[150px] h-[45.51px]',
        'w-[126px] h-[46px]',
        'w-[160px] h-[56px]',
        'w-[118px] h-[40px] mt-5',
        'w-[118px] h-[60px]',
        'w-[135px] h-[50px]',
    ]
    return (
        <section className="bg-[#F9F8FF] flex h-[180px] justify-center items-center">
            <div className="flex items-center justify-center gap-[70px] z-30">
                {
                    images.map((image,i)=><img key={i} src={image} className={st[i]} alt="support"/>)
                }
            </div>
        </section>
    )
}