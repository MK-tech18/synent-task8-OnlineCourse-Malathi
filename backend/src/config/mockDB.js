const fs = require('fs');
const path = require('path');

// Simple file-based mock database for development
class MockDB {
  constructor() {
    this.dataDir = path.join(__dirname, '../../db_data');
    this.ensureDir();
  }

  ensureDir() {
    if (!fs.existsSync(this.dataDir)) {
      fs.mkdirSync(this.dataDir, { recursive: true });
    }
  }

  getFile(collection) {
    return path.join(this.dataDir, `${collection}.json`);
  }

  read(collection) {
    try {
      const file = this.getFile(collection);
      if (fs.existsSync(file)) {
        const data = fs.readFileSync(file, 'utf8');
        return JSON.parse(data);
      }
      return [];
    } catch (error) {
      return [];
    }
  }

  write(collection, data) {
    const file = this.getFile(collection);
    fs.writeFileSync(file, JSON.stringify(data, null, 2));
  }

  insert(collection, doc) {
    const data = this.read(collection);
    doc.id = Date.now().toString();
    doc.createdAt = new Date();
    data.push(doc);
    this.write(collection, data);
    return doc;
  }

  findOne(collection, query) {
    const data = this.read(collection);
    return data.find(item => {
      return Object.keys(query).every(key => item[key] === query[key]);
    });
  }

  find(collection, query = {}) {
    const data = this.read(collection);
    if (Object.keys(query).length === 0) return data;
    return data.filter(item => {
      return Object.keys(query).every(key => item[key] === query[key]);
    });
  }

  updateOne(collection, query, update) {
    const data = this.read(collection);
    const index = data.findIndex(item => {
      return Object.keys(query).every(key => item[key] === query[key]);
    });
    if (index !== -1) {
      data[index] = { ...data[index], ...update, updatedAt: new Date() };
      this.write(collection, data);
      return data[index];
    }
    return null;
  }

  deleteOne(collection, query) {
    const data = this.read(collection);
    const index = data.findIndex(item => {
      return Object.keys(query).every(key => item[key] === query[key]);
    });
    if (index !== -1) {
      data.splice(index, 1);
      this.write(collection, data);
      return true;
    }
    return false;
  }
}

const mockDB = new MockDB();
module.exports = mockDB;
