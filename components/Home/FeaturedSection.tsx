import { Card, CardContent } from "@/components/ui/card"; // adjust path if needed

const FeaturedSection = () => {
  const items = [
    {
      img: "assets/img/theme/icons/feature-1.png",
      text: "Free Shipping",
      bg: "bg-green-100",
    },
    {
      img: "assets/img/theme/icons/feature-2.png",
      text: "Online Order",
      bg: "bg-blue-100",
    },
    {
      img: "assets/img/theme/icons/feature-3.png",
      text: "Save Money",
      bg: "bg-yellow-100",
    },
    {
      img: "assets/img/theme/icons/feature-4.png",
      text: "Promotions",
      bg: "bg-purple-100",
    },
    {
      img: "assets/img/theme/icons/feature-5.png",
      text: "Happy Sell",
      bg: "bg-pink-100",
    },
    {
      img: "assets/img/theme/icons/feature-6.png",
      text: "24/7 Support",
      bg: "bg-indigo-100",
    },
  ];

  return (
    <section className="featured section-padding relative py-12">
      <div className="container mx-auto px-4">
        <div className="flex  gap-6 justify-center">
          {items.map(({ img, text, bg }, i) => (
            <Card
              key={i}
              className="w-50 flex rounded border-gray-300 flex-col items-center text-center hover:shadow hover:-translate-y-1 transition-transform duration-300"
            >
              <CardContent className="flex flex-col items-center space-y-3 px-4">
                <div className="pb-2">
                  <img src={img} alt={text} />
                </div>

                <h4
                  className={`px-3 py-2 rounded text-xs text-primary font-semibold ${bg}`}
                >
                  {text}
                </h4>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedSection;
