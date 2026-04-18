// GitHub API Integration
// Requires token from user via UI to be functional
let githubToken = null;

async function createGitHubRepo(repoName, description, visibility = 'public') {
    if (!githubToken) throw new Error('Not connected to GitHub');
    
    const response = await fetch('https://api.github.com/user/repos', {
        method: 'POST',
        headers: {
            Authorization: `token ${githubToken}`,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            name: repoName,
            description: description,
            private: visibility === 'private'
        })
    });
    return await response.json();
}

window.connectGitHub = async (token) => {
    githubToken = token;
    // Basic verification...
    return true;
};
