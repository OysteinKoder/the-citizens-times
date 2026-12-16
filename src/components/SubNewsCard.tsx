import { MockMainNewsData, MockAdsData } from "../state/globalState";

// Sub news will be after the headline news
const SubNewsCard = () => {
  return (
    <div>
      {MockMainNewsData.value.map((news, index) => {
        const isAd = index % 3 === 2;
        const data = isAd
          ? MockAdsData.value[Math.floor(index / 3) % MockAdsData.value.length]
          : news;
        return (
          <div
            key={index}
            class="bg-base-100 mt-4 flex flex-row-reverse shadow-xl md:mt-10"
          >
            <figure class="align-center flex w-1/3 justify-center md:h-60">
              <img
                src={data.img}
                alt={data.title}
                class="w-full object-cover"
              />
            </figure>
            <div class="w-2/3">
              <h2 class="p-4 sm:font-semibold md:font-extrabold">
                {data.title}
              </h2>
              {isAd && (
                <span class="text-sm font-extralight">Sponsored Ad</span>
              )}
              <span class="sm mt-2 mb-2 hidden md:block md:font-light">
                {data.ingress}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default SubNewsCard;
