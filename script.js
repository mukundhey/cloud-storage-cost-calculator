// Approximate standard US/Global pricing per GB per month (in USD)
const pricingRates = {
    aws: {
        standard: 0.023,
        infrequent: 0.0125,
        archive: 0.0036,
        egress: 0.09
    },
    gcp: {
        standard: 0.020,
        infrequent: 0.010,
        archive: 0.0012,
        egress: 0.12
    },
    azure: {
        standard: 0.0184,
        infrequent: 0.010,
        archive: 0.00099,
        egress: 0.087
    }
};

function calculateCosts() {
    const storageGB = parseFloat(document.getElementById('storage').value) || 0;
    const tier = document.getElementById('tier').value;
    const transferGB = parseFloat(document.getElementById('transfer').value) || 0;

    // Calculate AWS
    const awsStorageCost = storageGB * pricingRates.aws[tier];
    const awsEgressCost = transferGB * pricingRates.aws.egress;
    const awsTotal = awsStorageCost + awsEgressCost;

    // Calculate GCP
    const gcpStorageCost = storageGB * pricingRates.gcp[tier];
    const gcpEgressCost = transferGB * pricingRates.gcp.egress;
    const gcpTotal = gcpStorageCost + gcpEgressCost;

    // Calculate Azure
    const azureStorageCost = storageGB * pricingRates.azure[tier];
    const azureEgressCost = transferGB * pricingRates.azure.egress;
    const azureTotal = azureStorageCost + azureEgressCost;

    // Update UI
    document.getElementById('aws-price').innerText = `$${awsTotal.toFixed(2)}`;
    document.getElementById('aws-details').innerText = `Storage: $${awsStorageCost.toFixed(2)} | Transfer: $${awsEgressCost.toFixed(2)}`;

    document.getElementById('gcp-price').innerText = `$${gcpTotal.toFixed(2)}`;
    document.getElementById('gcp-details').innerText = `Storage: $${gcpStorageCost.toFixed(2)} | Transfer: $${gcpEgressCost.toFixed(2)}`;

    document.getElementById('azure-price').innerText = `$${azureTotal.toFixed(2)}`;
    document.getElementById('azure-details').innerText = `Storage: $${azureStorageCost.toFixed(2)} | Transfer: $${azureEgressCost.toFixed(2)}`;
}

// Run calculation once on page load
window.onload = calculateCosts;
