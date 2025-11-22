
function InstaPostsGrid({ posts }) {
    return (
        <div className="p-4">
            <h3 className="text-lg font-semibold mb-3">Posts</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                {posts.map((post) => (
                    <div key={post.id}>
                        <div className="aspect-square overflow-hidden rounded-lg">
                            <img
                                src={post.image}
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div className="mt-1 flex items-center justify-between">
                            <Stars value={post.rating} />
                            <span className="text-sm">{post.rating}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

function Stars({ value }) {
    const rounded = Math.round(value * 2) / 2;
    const filled = Math.floor(rounded);
    const half = rounded - filled === 0.5;
    return (
        <div className="flex items-center">
            {[0, 1, 2, 3, 4].map((i) => {
                if (i < filled) {
                    return <span key={i}>🟊</span>;
                }
                if (i === filled && half) {
                    return <span key={i}>🟊</span>; // half star
                }
                return <span key={i}>☆</span>;
            })}
        </div>
    );
}

export default function Profile({
    user = {
        name: 'manjiri_chaukaskar',
        fullName: "Manjiri Chaukaskar",
        avatar: "https://th.bing.com/th/id/OIP.mOi9mW7wNGzZRy00tElvfwHaHa?w=162&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3",
        bio: "Artist",
        website: "www.abc.com",
        posts: 124,
        followers: 10110,
        following: 121
    },
    editable = true
}) {
    const postData = [
        { id: 1, image: "https://www.bing.com/th/id/OIP.xrdQlerx4RQDTOfHKY7sugHaE7?w=193&h=150&c=6&o=7&dpr=1.5&pid=1.7&rm=3", rating: 4.4, caption: "Beautiful Sunset painting " },
        { id: 2, image: "https://www.bing.com/th/id/OIP.xmi8qnhBGisl78N59quTggHaE8?w=193&h=150&c=6&o=7&dpr=1.5&pid=1.7&rm=3", rating: 4, caption: "Beautiful SUnset painting 2" },
        { id: 3, image: "https://www.bing.com/th/id/OIP.VJr_LOsl_S6EQhKD9vDAlQHaE8?w=193&h=150&c=6&o=7&dpr=1.5&pid=1.7&rm=3", rating: 3, caption: "Beautiful SUnset painting 3" },
        { id: 4, image: "https://www.bing.com/th/id/OIP.j0HQeegDd0JfuUEX-4U9vwHaFj?w=267&h=200&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3", rating: 4.5, caption: "Beautiful SUnset painting 4" },
        { id: 5, image: "https://www.bing.com/th/id/OIP.so1d8CGzGoOa1_StdNL9XgHaEo?w=296&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3", rating: 5, caption: "Beautiful SUnset painting 5" },
        { id: 6, image: "https://th.bing.com/th/id/OIP.CJeJjqEKLIsbfEc8qxa9YQHaHa?w=209&h=210&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3", rating: 4.4, caption: "Beautiful SUnset painting 6" },
        { id: 7, image: "https://th.bing.com/th/id/OIP.zn6v1481TnLP5TOsxXpEnQHaE8?w=293&h=196&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3", rating: 4.4, caption: "Beautiful SUnset painting 7" },
        { id: 8, image: "https://th.bing.com/th/id/OIP.S5Q5Qr14QGQTg8m0sHYwrgHaFE?w=238&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3", rating: 4.4, caption: "Beautiful SUnset painting 8" },
        { id: 9, image: "https://th.bing.com/th/id/OIP.Daxbed7GLKkqTrxcVn7tMAHaFj?w=253&h=189&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3", rating: 4.4, caption: "Beautiful SUnset painting 9" },
        { id: 10, image: "https://th.bing.com/th/id/OIP.16Ctokmao2B9xMHaWjx5DgHaHa?w=180&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3", rating: 4.4, caption: "Beautiful SUnset painting 10" }
    ];
    return (
        <>
            <div className="background w-full bg-gradient-to-b from-orange-200 to-purple-200 h-80 md:h-30">
                <div className="profile-pic w-full bg-gradient-to-b from-pink-300 to-orange-200 h-28 md:h-30 relative">
                    {editable && (
                        <button className="absolute top-4 right-4 bg-black text-white px-4 py-2 rounded hover:bg-purple-600">
                            Edit Profile
                        </button>
                    )}
                    <div className="max-w-4xl mx-auto px-4 py-8">
                        <div className="flex flex-col md:flex-row md:items-center md:space-x-8">
                            <div className="flex-shrink-0 flex items-center justify-center mb-4 md:mb-0 relative mx-auto">
                                <img src={user.avatar} alt={user.name} className="w-36 h-36 md:w-44 md:h-44 rounded-full object-cover border-4 border-pink-100 shadow-sm relative z-20" />
                                <svg className="absolute -inset-19 w-44 h-50 md:w-60 md:h-60 z-20" viewBox="0 0 208 208">
                                    <defs>
                                        <path id="circlePath" d="M 24,104 A 80,80 0 0,1 184,104" />
                                    </defs>
                                    <text fontSize="14" fill="black" textAnchor="middle" fontWeight="bold">
                                        <textPath href="#circlePath" startOffset="50%">{user.name}</textPath>
                                    </text>
                                </svg>
                            </div>
                        </div>
                    </div>
                    <div className="grid grid-cols-3 gap-4 mt-4 max-w-lg mx-auto">
                        <a href="#" className="flex items-center bg-purple-100 border border-gray-300 rounded-lg px-4 py-2 hover:bg-gray-50 transition-colors">
                            <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4 0a1 1 0 01-1 1h-2a1 1 0 01-1-1m2 0h2m4 0h2m-5 0a1 1 0 01-1-1V5a1 1 0 011-1h2.172a2 2 0 011.414.586l.828.828A2 2 0 0117 7.828V15a1 1 0 01-1 1z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            My Orders
                        </a>
                        <a href="#" className="flex items-center bg-purple-100 border border-gray-300 rounded-lg px-4 py-2 hover:bg-gray-50 transition-colors">
                            <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            Wishlist
                        </a>
                        <a href="#" className="flex items-center bg-purple-100 border border-gray-300 rounded-lg px-4 py-2 hover:bg-gray-50 transition-colors">
                            <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M12 1v22M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            Earnings
                        </a>
                    </div>
                </div>
            </div>
            <div className="posts w-full bg-gradient-to-b from-purple-200 to-pink-200 h-full">
                <div className="max-w-6xl mx-auto p-4">
                    <h3 className="text-lg font-medium mb-3 text-center">Artwork</h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                        {postData.map(post => (
                            <article key={post.id} className="bg-white rounded-lg p-3 flex flex-col shadow-md">
                                <div className="relative rounded-md overflow-hidden bg-black aspect-square">
                                    <img src={post.image} alt={post.caption || `Post ${post.id}`} className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-300" loading="lazy" />
                                </div>
                                <div className="flex items-center justify-between text-black">
                                    <div className="flex items-center gap-2">
                                        <Stars value={post.rating} />
                                        <span className="text-sm">{post.rating.toFixed(1)}</span>
                                    </div>
                                </div>
                                <div>
                                    <p className="text-sm text-black">
                                        {post.caption}
                                    </p>
                                </div>
                                <div className="flex items-center justify-between pt-1">
                                    <button className="text-sm text-black bg-blue-400 hover:underline flex items-center gap-1 px-3 py-1 rounded-full">View</button>
                                    <button className="text-sm text-red bg-red-400 hover:underline flex items-center gap-1 px-3 py-1 rounded-full">Delete</button>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
}
