# Module Point de Vente (POS)

## 📦 Structure

### Services (`src/services/pos/`)
- **venteService.js** - Gestion des ventes et détails de vente
- **caisseService.js** - Ouverture/fermeture de caisse et sessions
- **boutiqueService.js** - Gestion des boutiques/magasins
- **retourService.js** - Gestion des retours produits
- **factureService.js** - Génération et gestion des factures

### Vues (`src/views/pos/`)
- **VenteView.vue** - Interface de point de vente (caisse)
- **HistoriqueVentesView.vue** - Historique et recherche de ventes
- **RetoursView.vue** - Gestion des retours et échanges
- **BoutiquesView.vue** - Gestion des boutiques

## 🎯 Fonctionnalités

### 1. Point de Vente (VenteView)
- ✅ Ouverture/fermeture de caisse
- ✅ Recherche d'articles
- ✅ Panier avec ajout/suppression d'articles
- ✅ Gestion des quantités
- ✅ Sélection du client
- ✅ Calcul automatique du total
- ✅ Validation de vente

**Routes:**
- `/pos/vente` - Interface de caisse

### 2. Historique des Ventes (HistoriqueVentesView)
- ✅ Liste de toutes les ventes
- ✅ Filtres par date et statut
- ✅ Vue détaillée d'une vente
- ✅ Génération de facture
- ✅ Statistiques par statut

**Routes:**
- `/pos/historique` - Historique complet

### 3. Retours Produits (RetoursView)
- ✅ Création de demandes de retour
- ✅ Traitement (accepter/refuser)
- ✅ Statistiques des retours
- ✅ Filtrage par statut
- ✅ Vue détaillée des retours

**Routes:**
- `/pos/retours` - Gestion des retours

### 4. Boutiques (BoutiquesView)
- ✅ Liste des boutiques
- ✅ Création/modification/suppression
- ✅ Vue en cartes
- ✅ Statistiques par boutique (à venir)

**Routes:**
- `/pos/boutiques` - Gestion des boutiques

## 🔄 Flux de Travail

### Vente Standard
1. Ouvrir une caisse (montant initial)
2. Sélectionner des articles
3. Ajouter au panier
4. Sélectionner un client (optionnel)
5. Valider la vente
6. Générer une facture

### Retour Produit
1. Créer une demande de retour
2. Sélectionner la vente d'origine
3. Choisir l'article et la quantité
4. Indiquer le motif
5. Traitement par le gestionnaire
6. Application de l'action (remboursement/échange)

## 🎨 Composants UI

### Cartes Statistiques
- Total retours
- Retours en attente
- Retours acceptés
- Retours refusés

### Modales
- Ouverture de caisse
- Fermeture de caisse
- Création de retour
- Détails de vente/retour
- Formulaire boutique

### États
- ✅ Chargement (loading spinner)
- ✅ Vide (empty state)
- ✅ Erreur (error handling)
- ✅ Traitement (processing)

## 🔐 Sécurité

Toutes les routes nécessitent une authentification:
```javascript
meta: { requiresAuth: true }
```

## 📊 Statuts

### Ventes
- `EN_COURS` - Vente en cours de création
- `VALIDEE` - Vente validée
- `ANNULEE` - Vente annulée

### Retours
- `EN_ATTENTE` - En attente de traitement
- `ACCEPTE` - Retour accepté
- `REFUSE` - Retour refusé

### Caisses
- `OUVERTE` - Caisse ouverte
- `FERMEE` - Caisse fermée

## 🚀 Utilisation

### Import des services
```javascript
import venteService from '@/services/pos/venteService'
import caisseService from '@/services/pos/caisseService'
```

### Exemple: Créer une vente
```javascript
const venteData = {
  idclient: 1, // optionnel
  montanttotal: 15000,
  statut: 'VALIDEE',
  details: [
    {
      idarticle: 5,
      quantite: 2,
      prixunitaire: 7500,
      prixtotal: 15000
    }
  ]
}

await venteService.create(venteData)
```

### Exemple: Ouvrir une caisse
```javascript
const sessionData = {
  idcaisse: 1,
  montantinitial: 50000
}

await caisseService.ouvrir(sessionData)
```

## 🎨 Couleurs par Statut

### Ventes
- En cours: `bg-yellow-100 text-yellow-800`
- Validée: `bg-green-100 text-green-800`
- Annulée: `bg-red-100 text-red-800`

### Retours
- En attente: `bg-yellow-100 text-yellow-800`
- Accepté: `bg-green-100 text-green-800`
- Refusé: `bg-red-100 text-red-800`

## 📝 TODO
- [ ] Gestion des paiements multiples
- [ ] Impression de tickets de caisse
- [ ] Statistiques de vente par boutique
- [ ] Export des ventes (CSV, PDF)
- [ ] Gestion des livraisons
- [ ] Scanner de code QR pour articles
- [ ] Mode offline pour caisse
- [ ] Historique des sessions de caisse
