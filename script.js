
const aboutHTML = `<section>
    <div class="about-section">
            <h2>About</h2>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Error necessitatibus porro, omnis cum soluta veritatis.</p>
        </div>

        <div class="about-center">
            <article class="about-img">
                <img src="./assets/img2.jpg" alt="mountain">
            </article>

            <article class="about">
                <div class="btn container">
                    <button class="tab-btn active" data-id="history">History</button>
                    <button class="tab-btn" data-id="vision">Vision</button>
                    <button class="tab-btn" data-id="goals">Goals</button>
                </div>

                <div class="about-content">
                    <div class="content active" id="history">
                        <h4>History</h4>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Laborum maxime magni voluptate illo cumque omnis dolores eaque quidem repellendus qui facilis explicabo ab hic iure natus, vitae debitis repellat quam accusantium dolore? Enim architecto doloremque quis nihil natus iusto vero alias blanditiis expedita quae excepturi, ut iure labore itaque perspiciatis nostrum, minus recusandae quibusdam vel amet nesciunt magni at corporis.</p>
                    </div>

                    <div class="content" id="vision">
                        <h4>Vision</h4>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Laborum maxime magni voluptate illo cumque omnis dolores eaque quidem repellendus qui facilis explicabo ab hic iure natus, vitae debitis repellat quam accusantium dolore? Enim architecto doloremque quis nihil natus iusto vero alias blanditiis expedita quae excepturi, ut iure labore itaque perspiciatis nostrum, minus recusandae quibusdam vel amet nesciunt magni at corporis.</p>
                    </div>

                    <div class="content" id="goals">
                        <h4>Goals</h4>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Laborum maxime magni voluptate illo cumque omnis dolores eaque quidem repellendus qui facilis explicabo ab hic iure natus, vitae debitis repellat quam accusantium dolore? Enim architecto doloremque quis nihil natus iusto vero alias blanditiis expedita quae excepturi, ut iure labore itaque perspiciatis nostrum, minus recusandae quibusdam vel amet nesciunt magni at corporis..</p>
                    </div>
                </div>
            </article>
        </div>
    </section>`;

    document.body.innerHTML = aboutHTML;

    const btns = document.querySelectorAll('.tab-btn');
    const articles = document.querySelectorAll('.content');
    const about = document.querySelector('.about');

    about.addEventListener('click', function (e) {
        const id = e.target.dataset.id;
        if (id) {
            btns.forEach(btn => btn.classList.remove('active'));
            e.target.classList.add('active');
            articles.forEach(article => article.classList.remove('active'));
            const element = document.getElementById(id);
            element.classList.add('active');
        }
    })