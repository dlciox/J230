# 🍳 Recipe Manager

Projekt na przedmiot INT.02. Celem aplikacji jest zarządzanie przepisami.

## 📝 Opis projektu

Recipe Manager to aplikacja zbudowana w Node.js z użyciem Express i MongoDB. Pozwala na dodawanie, edycję, przeglądanie oraz filtrowanie przepisów kulinarnych według kategorii kuchni (polska, włoska, azjatycka, meksykańska, amerykańska). Aplikacja wykorzystuje szablony EJS do renderowania widoków oraz bazy danych NoSQL MongoDB do przechowywania danych.

## ✅ Funkcjonalności

- Przeglądanie listy wszystkich przepisów
- Filtrowanie przepisów według kategorii kuchni (parametry GET)
- Dodawanie nowych przepisów z walidacją formularza
- Edycja istniejących przepisów
- Usuwanie przepisów
- Wyświetlanie szczegółów pojedynczego przepisu
- Losowanie przepisu do przygotowania

## 🚀 Uruchomienie

### Wymagania
- **Docker**
- **Node.js** w wersji 18 lub nowszej
- **npm** (menedżer pakietów)

### Instrukcja

1. Sklonuj repozytorium:
```bash
git clone <url-repozytorium>
cd recipe_manager
```

2. Uruchom MongoDB w kontenerze Docker (szczegóły w pliku `docker.txt`):
```bash
docker run -d --name recipe_manager -p 27017:27017 mongo:6.0
```

3. Zainstaluj zależności:
```bash
npm install
```

4. Uruchom aplikację:
```bash
npm start
```

5. Otwórz w przeglądarce:
```
http://localhost:3000
```

## 🔗 Lista endpointów

### Główne trasy
- `GET /` – lista wszystkich przepisów (z opcjonalnym filtrowaniem `?category=...`)
- `GET /recipes/:id` – szczegóły pojedynczego przepisu
- `GET /random` – losowy przepis

### Zarządzanie przepisami
- `GET /add` – formularz dodawania nowego przepisu
- `POST /add` – utworzenie nowego przepisu
- `GET /edit/:id` – formularz edycji przepisu
- `POST /edit/:id` – aktualizacja przepisu
- `GET/POST /delete/:id` – usunięcie przepisu

### Filtrowanie
Parametr `category` w URL pozwala filtrować przepisy według kuchni:
- `/?category=polska`
- `/?category=wloska`
- `/?category=azjatycka`
- `/?category=meksykanska`
- `/?category=amerikanska`

## 🧰 Technologie

- **Node.js** – środowisko uruchomieniowe
- **Express 5.2.1** – framework webowy
- **MongoDB 7.0.0** – baza danych NoSQL
- **EJS 3.1.10** – silnik szablonów
- **Docker** – konteneryzacja bazy danych
- **CSS** – stylowanie interfejsu

## 👤 Autor

Dominik Węgrzynowicz

## 📑 Licencja

Projekt jest udostępniony na licencji MIT. Więcej szczegółów w pliku **LICENSE**.
