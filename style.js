/* Configurações Globais */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

body {
    background-color: #f4f6f8;
    color: #333;
    line-height: 1.6;
}

/* Cabeçalho */
header {
    background-color: #1b4332;
    color: #fff;
    padding: 1.2rem 8%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    box-shadow: 0 4px 6px rgba(0,0,0,0.1);
}

header .logo h1 {
    font-size: 1.8rem;
}

header .logo span {
    color: #52b788;
}

header nav ul {
    display: flex;
    list-style: none;
    gap: 20px;
}

header nav a {
    color: #fff;
    text-decoration: none;
    font-weight: 600;
    transition: color 0.3s;
}

header nav a:hover {
    color: #52b788;
}

/* Hero Section */
.hero {
    background: linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=1200&auto=format&fit=crop');
    background-size: cover;
    background-position: center;
    color: #fff;
    text-align: center;
    padding: 4rem 1rem;
}

.hero h2 {
    font-size: 2.2rem;
    margin-bottom: 0.5rem;
}

/* Layout Principal */
.container {
    max-width: 1100px;
    margin: 2rem auto;
    padding: 0 1rem;
    display: grid;
    grid-template-columns: 2fr 1fr;
    gap: 2rem;
}

/* Post Cards */
.posts-container {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
}

.post-card {
    background-color: #fff;
    border-radius: 8px;
    overflow: hidden;
    box-shadow: 0 2px 8px rgba(0,0,0,0.08);
    display: flex;
    flex-direction: column;
}

.post-card img {
    width: 100%;
    height: 220px;
    object-fit: cover;
}

.post-content {
    padding: 1.5rem;
}

.tag {
    background-color: #d8f3dc;
    color: #1b4332;
    padding: 0.2rem 0.6rem;
    font-size: 0.8rem;
    font-weight: bold;
    border-radius: 4px;
    text-transform: uppercase;
}

.post-content h3 {
    margin: 0.8rem 0;
    color: #1b4332;
}

.post-content p {
    color: #666;
    margin-bottom: 1rem;
}

.like-btn {
    background-color: #f8f9fa;
    border: 1px solid #ddd;
    padding: 0.5rem 1rem;
    border-radius: 20px;
    cursor: pointer;
    font-weight: bold;
    transition: background 0.2s;
}

.like-btn:hover {
    background-color: #ffe6e6;
    border-color: #ff4d4d;
}

/* Sidebar */
.sidebar .widget {
    background-color: #fff;
    padding: 1.5rem;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0,0,0,0.08);
}

.sidebar h3 {
    margin-bottom: 0.8rem;
    color: #1b4332;
}

.sidebar p {
    font-size: 0.9rem;
    color: #666;
    margin-bottom: 1rem;
}

.sidebar input {
    width: 100%;
    padding: 0.8rem;
    margin-bottom: 0.8rem;
    border: 1px solid #ccc;
    border-radius: 4px;
}

.sidebar button {
    width: 100%;
    padding: 0.8rem;
    background-color: #2d6a4f;
    color: #fff;
    border: none;
    border-radius: 4px;
    font-weight: bold;
    cursor: pointer;
    transition: background 0.3s;
}

.sidebar button:hover {
    background-color: #1b4332;
}

#form-msg {
    margin-top: 0.8rem;
    font-weight: bold;
}

.hidden {
    display: none;
}

/* Rodapé */
footer {
    background-color: #1b4332;
    color: #fff;
    text-align: center;
    padding: 1.5rem;
    margin-top: 3rem;
}

/* Responsividade para celulares */
@media (max-width: 768px) {
    .container {
        grid-template-columns: 1fr;
    }
    
    header {
        flex-direction: column;
        gap: 1rem;
    }
}