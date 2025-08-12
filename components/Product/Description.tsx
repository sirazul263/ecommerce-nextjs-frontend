import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import Rating from "../Common/Rating";
import { MdArrowRightAlt } from "react-icons/md";
import { motion } from "framer-motion";

const Description = () => {
  return (
    <div className="w-full">
      <Tabs defaultValue="description" className="w-full">
        {/* Tab Headers */}
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="description" className="uppercase">
            Description
          </TabsTrigger>
          <TabsTrigger value="additional-info" className="uppercase">
            Additional Info
          </TabsTrigger>
          <TabsTrigger value="reviews" className="uppercase">
            Reviews (3)
          </TabsTrigger>
        </TabsList>

        {/* Description Tab */}
        <TabsContent value="description" className="space-y-4 mt-4">
          <div className="text-[15px] text-gray-600">
            <p className="mb-4 fw-normal ">
              Uninhibited carnally hired played in whimpered dear gorilla koala
              depending and much yikes off far quetzal goodness and from for
              grimaced goodness unaccountably and meadowlark near unblushingly
              crucial scallop tightly neurotic hungrily some and dear furiously
              this apart.
            </p>
            <p className="mb-4">
              Spluttered narrowly yikes left moth in yikes bowed this that
              grizzly much hello on spoon-fed that alas rethought much decently
              richly and wow against the frequent fluidly at formidable
              acceptably flapped besides and much circa far over the bucolically
              hey precarious goldfinch mastodon goodness gnashed a jellyfish and
              one however because.
            </p>
            <ul className="mt-5">
              <li>
                <span>Type Of Packing</span> Bottle
              </li>
              <li>
                <span>Color</span> Green, Pink, Powder Blue, Purple
              </li>
              <li>
                <span>Quantity Per Case</span> 100ml
              </li>
              <li>
                <span>Ethyl Alcohol</span> 70%
              </li>
              <li>
                <span>Piece In One</span> Carton
              </li>
            </ul>
            <hr className="" />
            <p>
              Laconic overheard dear woodchuck wow this outrageously taut beaver
              hey hello far meadowlark imitatively egregiously hugged that yikes
              minimally unanimous pouted flirtatiously as beaver beheld above
              forward energetic across this jeepers beneficently cockily less a
              the raucously that magic upheld far so the this where crud then
              below after jeez enchanting drunkenly more much wow callously
              irrespective limpet.
            </p>
            <h4 className="mt-30">Packaging & Delivery</h4>
            <hr className="" />
            <p>
              Less lion goodness that euphemistically robin expeditiously
              bluebird smugly scratched far while thus cackled sheepishly rigid
              after due one assenting regarding censorious while occasional or
              this more crane went more as this less much amid overhung
              anathematic because much held one exuberantly sheep goodness so
              where rat wry well concomitantly.
            </p>
            <p>
              Scallop or far crud plain remarkably far by thus far iguana lewd
              precociously and and less rattlesnake contrary caustic wow this
              near alas and next and pled the yikes articulate about as less
              cackled dalmatian in much less well jeering for the thanks blindly
              sentimental whimpered less across objectively fanciful grimaced
              wildly some wow and rose jeepers outgrew lugubrious luridly
              irrationally attractively dachshund.
            </p>
          </div>
        </TabsContent>

        {/* Additional Info Tab */}
        <TabsContent value="additional-info" className="mt-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              <tr>
                <th className="text-left font-semibold py-2">Stand Up</th>
                <td>35″L x 24″W x 37-45″H</td>
              </tr>
              <tr>
                <th className="text-left font-semibold py-2">
                  Folded (w/o wheels)
                </th>
                <td>32.5″L x 18.5″W x 16.5″H</td>
              </tr>
              <tr>
                <th className="text-left font-semibold py-2">
                  Folded (w/ wheels)
                </th>
                <td>32.5″L x 24″W x 18.5″H</td>
              </tr>
              {/* Repeat for all rows */}
              <tr>
                <th className="text-left font-semibold py-2">Color</th>
                <td>Black, Blue, Red, White</td>
              </tr>
              <tr>
                <th className="text-left font-semibold py-2">Size</th>
                <td>M, S</td>
              </tr>
            </tbody>
          </table>
        </TabsContent>

        {/* Reviews Tab */}
        <TabsContent value="reviews" className="mt-4 space-y-6">
          <div>
            <h4 className="font-semibold text-lg">
              Customer questions & answers
            </h4>
            <div className="space-y-4 mt-4">
              {[
                {
                  name: "Jacky Chan",
                  since: "Since 2012",
                  avatar: "/assets/img/page/avatar-6.jpg",
                  text: "Thank you very fast shipping from Poland only 3 days.",
                  rating: 4,
                },
                {
                  name: "Ana Rosie",
                  since: "Since 2008",
                  avatar: "/assets/img/page/avatar-7.jpg",
                  text: "Great low price and works well.",
                  rating: 4.5,
                },
                {
                  name: "Steven Keny",
                  since: "Since 2010",
                  avatar: "/assets/img/page/avatar-8.jpg",
                  text: "Authentic and Beautiful, Love these way more than ever expected.",
                  rating: 3,
                },
              ].map((review, i) => (
                <div key={i} className="flex gap-4">
                  <div className="text-center">
                    <img
                      src={review.avatar}
                      alt={review.name}
                      className="w-16 h-16 rounded-full object-cover"
                    />
                    <h6 className="mt-2 font-semibold">{review.name}</h6>
                    <p className="text-xs text-gray-500">{review.since}</p>
                  </div>
                  <div>
                    <Rating rating={review.rating} />
                    <p className="mt-1">{review.text}</p>
                    <div className="flex items-center mt-2">
                      <p className="text-xs text-gray-400 ">
                        December 4, 2020 at 3:12 pm
                      </p>
                      <motion.button
                        type="button"
                        className="btn bg-transparent flex items-center ms-5 text-primary text-sm"
                        initial="initial"
                        whileHover="hover"
                      >
                        Reply{" "}
                        <motion.span
                          className="ms-1"
                          variants={{
                            initial: { x: 0 },
                            hover: { x: 5 },
                          }}
                        >
                          <MdArrowRightAlt size={20} />
                        </motion.span>
                      </motion.button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Add Review Form */}
          <div>
            <h4 className="font-semibold text-lg">Add a review</h4>
            <form className="space-y-4 mt-4">
              <textarea
                className="w-full border rounded p-2"
                rows={4}
                placeholder="Write Comment"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  className="border rounded p-2"
                  type="text"
                  placeholder="Name"
                />
                <input
                  className="border rounded p-2"
                  type="email"
                  placeholder="Email"
                />
              </div>
              <input
                className="border rounded p-2 w-full"
                type="text"
                placeholder="Website"
              />
              <button
                type="submit"
                className="bg-primary text-white px-4 py-2 rounded"
              >
                Submit Review
              </button>
            </form>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Description;
