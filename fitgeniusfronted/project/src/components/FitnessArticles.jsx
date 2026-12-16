import React from "react";
import "./FitnessArticles.css";

function FitnessArticles() {

    const articles = [
        {
            image: "https://media.post.rvohealth.io/wp-content/uploads/2020/08/Female_Stretching_Outside_732x549-thumbnail-732x549.jpg",
            title: "Which Is Better for Your Health: Walking or Running?",
            description:
                "Walking and running are both great exercises. Discover their health benefits and find what works best for your fitness goals.",
            link: "https://www.healthline.com/health/walking-vs-running"
        },
        {
            image: "https://media.post.rvohealth.io/wp-content/uploads/2021/09/runner-running-732x549-thumbnail-732x549.jpg",
            title: "What Is a Runner's Body? It's More Than a Look",
            description:
                "Running is about more than appearance. Explore how running supports your overall health and fitness.",
            link: "https://www.healthline.com/health/fitness/runners-body"
        },
        {
            image: "https://media.post.rvohealth.io/wp-content/uploads/2021/10/Female_Running_732x549-thumbnail-732x549.jpg",
            title: "How Running Affects Your Knees",
            description:
                "Understand how running affects your knees and discover ways to support healthy movement.",
            link: "https://www.healthline.com/health/fitness/is-running-bad-for-your-knees"
        },
        {
            image: "https://media.post.rvohealth.io/wp-content/uploads/2020/03/Male_VO2_Testing_732x549-thumbnail-732x549.jpg",
            title: "What Your VO2 Max Means for Your Health",
            description:
                "Learn what VO2 max measures, why it matters for aerobic fitness and how to improve it.",
            link: "https://www.healthline.com/health/vo2-max"
        }
    ];

    return (
        <section className="fitness-articles" id="articles">

            <div className="articles-heading">
                <span id="one">FITNESS & WELLNESS</span>
                <h2>Explore <span id="two">Fitness</span> Articles</h2>
                <p>
                    Discover useful fitness knowledge, workout tips
                    and expert health insights.
                </p>
            </div>

            <div className="articles-container">

                {articles.map((article, index) => (

                    <article className="article-card" key={index}>

                        <a
                            href={article.link}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <img
                                src={article.image}
                                alt={article.title}
                            />
                        </a>

                        <div className="article-content">

                            <h3>
                                <a
                                    href={article.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    {article.title}
                                </a>
                            </h3>

                            <p>{article.description}</p>

                            <a
                                href={article.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="read-more"
                            >
                                Read Article →
                            </a>

                        </div>

                    </article>

                ))}

            </div>

        </section>
    );
}

export default FitnessArticles;
