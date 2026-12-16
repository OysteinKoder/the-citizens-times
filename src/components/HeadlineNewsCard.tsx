import { MockMainNewsData } from "../state/globalState";

// The headline news will be the first two news shown
const HeadlineNewsCard = () => {
  return (
    <div>
      {MockMainNewsData.value.slice(0, 2).map((news) => (
        <div
          key={news.ingress}
          class="bg-base-100 mt-4 shadow-xl md:mt-10 md:pt-2"
        >
          <figure class="align-center flex justify-center p-0 md:h-60">
            <img src={news.img} alt={news.alt} class="w-full object-contain" />
          </figure>
          <div class="p-1">
            <h2 class="p-4 sm:font-semibold md:font-extrabold">{news.title}</h2>
            <span class="sm hidden p-4 md:block md:font-light">
              {news.ingress}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default HeadlineNewsCard;
